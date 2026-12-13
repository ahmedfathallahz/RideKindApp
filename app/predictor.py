"""Fare prediction adapter. Uses the exported stack bundle when available.

Without an exported notebook artifact, the app stays usable in clearly labelled demo mode.
The demo formula is not represented as a trained ML prediction.
"""

import json
import math
import os
from datetime import datetime
from pathlib import Path

import numpy as np


class FarePredictor:
    def __init__(self):
        bundle = os.getenv("RIDE_MODEL_DIR", "").strip()
        artifacts_root = Path(__file__).resolve().parent.parent / "artifacts"
        default_bundle = artifacts_root / "nyc_yellow_taxi_model"
        native_bundle = artifacts_root / "native_model_candidates"
        if bundle:
            self.bundle_dir = Path(bundle)
        elif default_bundle.exists():
            self.bundle_dir = default_bundle
        else:
            self.bundle_dir = native_bundle if native_bundle.exists() else None
        self.ready = False
        self.load_error = None
        self.base_models = {}
        self.pipeline = None
        self.native_lgbm = None
        self.native_lgbm_metadata = None
        if self.bundle_dir and self.bundle_dir.exists():
            try:
                self._load_bundle()
            except Exception as exc:  # Startup should remain available if optional ML files are absent.
                self.load_error = f"{type(exc).__name__}: {exc}"
                print(f"Fare model could not be loaded; demo estimate is active: {self.load_error}", flush=True)

    def _load_bundle(self):
        if self.bundle_dir.name == "native_model_candidates":
            native_dir = self.bundle_dir
        elif self.bundle_dir.name == "nyc_yellow_taxi_model":
            native_dir = self.bundle_dir.parent / "native_model_candidates"
        else:
            native_dir = self.bundle_dir / "native_model_candidates"
            if not native_dir.exists():
                native_dir = self.bundle_dir
        native_model_path = native_dir / "lightgbm_model.txt"
        native_metadata_path = native_dir / "candidate_metadata.json"
        if native_model_path.exists() and native_metadata_path.exists():
            from lightgbm import Booster

            self.native_lgbm = Booster(model_file=str(native_model_path))
            self.native_lgbm_metadata = json.loads(native_metadata_path.read_text(encoding="utf-8"))
            category_levels = self.native_lgbm.pandas_categorical
            category_columns = self.native_lgbm_metadata["categorical_features"]
            if not category_levels or len(category_levels) != len(category_columns):
                raise ValueError("The saved LightGBM model is missing its pandas category levels.")
            self.ready = True
            self.model_family = "LightGBM"
            return

        from pyspark.ml import PipelineModel
        from pyspark.sql import SparkSession

        spark = (
            SparkSession.builder.appName("RideBookingInference")
            .master(os.getenv("SPARK_MASTER", "local[*]"))
            .config("spark.ui.enabled", "false")
            .config("spark.sql.session.timeZone", "America/New_York")
            .getOrCreate()
        )

        pipeline_path = self.bundle_dir / "fare_prediction_pipeline"
        metadata_path = self.bundle_dir / "model_metadata.json"
        if pipeline_path.exists() and metadata_path.exists():
            self.spark = spark
            self.pipeline = PipelineModel.load(str(pipeline_path))
            self.model_metadata = json.loads(metadata_path.read_text(encoding="utf-8"))
            self.prediction_column = self.model_metadata.get("prediction_column", "prediction")
            self.ready = True
            return

        import joblib
        from pyspark.ml.regression import (
            GBTRegressionModel,
            LinearRegressionModel,
            RandomForestRegressionModel,
        )
        from pyspark.sql import Row, SparkSession

        self.meta = json.loads((self.bundle_dir / "stacking_metadata.json").read_text(encoding="utf-8"))
        self.meta_model = joblib.load(self.bundle_dir / "ridge_meta_model.joblib")
        self.native_state = joblib.load(self.bundle_dir / "native_feature_metadata.joblib")
        self.preprocessor = PipelineModel.load(str(self.bundle_dir / "feature_preprocessing_model"))
        self.spark = spark

        native_dir = self.bundle_dir.parent
        spark_types = {
            "Tuned Linear Regression": LinearRegressionModel,
            "Tuned Random Forest": RandomForestRegressionModel,
            "Tuned Gradient-Boosted Trees": GBTRegressionModel,
        }
        for name in self.meta["base_models"]:
            if name in spark_types:
                safe = name.replace("-", "_").replace(" ", "_").lower()
                self.base_models[name] = spark_types[name].load(str(self.bundle_dir / safe))
            elif name == "LightGBM":
                from lightgbm import Booster
                self.base_models[name] = Booster(model_file=str(native_dir / "lightgbm_model.txt"))
            elif name == "CatBoost":
                from catboost import CatBoostRegressor
                model = CatBoostRegressor()
                model.load_model(str(native_dir / "catboost_model.cbm"))
                self.base_models[name] = model
            elif name == "XGBoost":
                from xgboost import XGBRegressor
                model = XGBRegressor()
                model.load_model(str(native_dir / "xgboost_model.json"))
                self.base_models[name] = model
            else:
                raise ValueError(f"Unsupported stacking base model: {name}")
        self.ready = True

    @staticmethod
    def _engineered_features(pickup_zone_id: int, dropoff_zone_id: int,
                             passenger_count: int, pickup_at: datetime):
        hour = pickup_at.hour + pickup_at.minute / 60.0
        # Spark dayofweek convention: Sunday=1, ..., Saturday=7.
        pickup_day = ((pickup_at.weekday() + 1) % 7) + 1
        angle = 2.0 * math.pi * hour / 24.0
        return {
            "PULocationID": int(pickup_zone_id),
            "DOLocationID": int(dropoff_zone_id),
            "Pickup_Day": int(pickup_day),
            "passenger_count": int(passenger_count),
            "Pickup_Hour_Sin": float(math.sin(angle)),
            "Pickup_Hour_Cos": float(math.cos(angle)),
            "Same_Zone": int(pickup_zone_id == dropoff_zone_id),
        }

    def predict(self, pickup_zone_id: int, dropoff_zone_id: int,
                passenger_count: int, pickup_at: datetime,
                pickup_coordinates: tuple[float, float],
                dropoff_coordinates: tuple[float, float]):
        if self.ready:
            return self._predict_model(pickup_zone_id, dropoff_zone_id, passenger_count, pickup_at)
        return self._demo_estimate(passenger_count, pickup_coordinates, dropoff_coordinates)

    def _predict_model(self, pickup_zone_id, dropoff_zone_id, passenger_count, pickup_at):
        if self.pipeline is not None:
            from pyspark.sql import Row

            features = self._engineered_features(
                pickup_zone_id, dropoff_zone_id, passenger_count, pickup_at
            )
            prepared = self.spark.createDataFrame([Row(**features)])
            prediction = self.pipeline.transform(prepared).select(self.prediction_column).first()[0]
            return {"amount": round(max(0.0, float(prediction)), 2), "source": "spark_fare_pipeline", "is_demo": False}

        if self.native_lgbm is not None:
            import pandas as pd

            features = self._engineered_features(
                pickup_zone_id, dropoff_zone_id, passenger_count, pickup_at
            )
            feature_columns = self.native_lgbm_metadata["features"]
            categorical_columns = self.native_lgbm_metadata["categorical_features"]
            frame = pd.DataFrame([{column: features[column] for column in feature_columns}])
            for column, categories in zip(categorical_columns, self.native_lgbm.pandas_categorical):
                values = frame[column].fillna("__MISSING__").astype(str)
                frame[column] = pd.Categorical(values, categories=categories)
            price = float(self.native_lgbm.predict(frame[feature_columns])[0])
            return {"amount": round(max(0.0, price), 2), "source": "lightgbm_native", "is_demo": False}

        import pandas as pd
        from pyspark.sql import Row

        features = self._engineered_features(
            pickup_zone_id, dropoff_zone_id, passenger_count, pickup_at
        )
        transformed = self.preprocessor.transform(self.spark.createDataFrame([Row(**features)]))
        spark_columns = {
            "Tuned Linear Regression": "pred_lr",
            "Tuned Random Forest": "pred_rf",
            "Tuned Gradient-Boosted Trees": "pred_gbt",
        }
        predictions = {}
        for name in self.meta["base_models"]:
            model = self.base_models[name]
            if name in spark_columns:
                row = model.transform(transformed).select(spark_columns[name]).first()
                predictions[name] = float(row[0])
                continue

            native_state = self.native_state
            row = dict(features)
            passenger_median = native_state["native_passenger_median"]
            row["passenger_count"] = passenger_count if passenger_count is not None else passenger_median
            pdf = pd.DataFrame([row])
            for column in native_state["native_categorical_cols"]:
                values = pdf[column].fillna("__MISSING__").astype(str)
                pdf[column] = pd.Categorical(
                    values, categories=native_state["native_category_levels"][column]
                )
            native_columns = native_state["native_feature_cols"]
            model_frame = pdf[native_columns].copy()
            if name == "CatBoost":
                for column in native_state["native_categorical_cols"]:
                    model_frame[column] = model_frame[column].astype("string").fillna("__MISSING__").astype(str)
            predictions[name] = float(model.predict(model_frame)[0])

        ordered = np.asarray([[predictions[name] for name in self.meta["base_models"]]], dtype=np.float64)
        price = float(self.meta_model.predict(ordered)[0])
        return {"amount": round(max(0.0, price), 2), "source": "ml_stacking", "is_demo": False}

    @staticmethod
    def _demo_estimate(passenger_count, pickup_coordinates, dropoff_coordinates):
        """Transparent temporary fare preview used until the trained bundle is installed."""
        lat1, lon1 = pickup_coordinates
        lat2, lon2 = dropoff_coordinates
        radius_miles = 3958.8
        p1, p2 = math.radians(lat1), math.radians(lat2)
        dp = math.radians(lat2 - lat1)
        dl = math.radians(lon2 - lon1)
        a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
        miles = 2 * radius_miles * math.asin(math.sqrt(a))
        estimate = 4.5 + 2.25 * miles + 0.75 * max(0, passenger_count - 1)
        return {"amount": round(estimate, 2), "source": "demo_preview", "is_demo": True}


fare_predictor = FarePredictor()
