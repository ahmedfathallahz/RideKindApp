const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
// Optional: paste a newly rotated CARTO basemap key here. The default OSM tiles need no key for light demo use.
const CARTO_BASEMAP_KEY = "cb1_5peu_1_48d7fadac4b5d33216a39ce1";

const copy = {
  ar: {
    brandTag:"مشوار أهدى، بخطوة أوضح", navBook:"احجز مشوار", navTrips:"رحلاتي", navDriver:"لوحة السائق", account:"حسابي", switchLanguage:"Switch to English", switchThemeDark:"تفعيل الوضع الليلي", switchThemeLight:"تفعيل الوضع النهاري",
    heroEyebrow:"مشاوير المدينة، بشكل أبسط", heroTitle:"رحلتك تبدأ", heroBody:"اختار وجهتك، شوف تقدير الأجرة، وابعت طلبك للسائقين المتاحين. كل التفاصيل قدامك قبل ما تتحرك.", heroAction:"ابدأ الحجز", heroPickup:"نقطة الانطلاق", heroDestination:"الوجهة",
    step01:"الخطوة 01", bookingTitle:"تفاصيل مشوارك", demoNotice:"تقدير تجريبي إلى أن يتم ربط موديل الأجرة المدرّب.", pickupLabel:"من", dropoffLabel:"إلى", useLocation:"استخدم موقعي الحالي", locationHint:"هنحدد أقرب منطقة تجريبية؛ راجع اختيار منطقة TLC قبل التقدير.", pickupTime:"موعد الانطلاق (توقيت نيويورك)", passengers:"عدد الركاب", estimateFare:"احسب تقدير الأجرة", estimatedFare:"الأجرة الأساسية المتوقعة", approxDistance:"مسافة تقريبية", approxDuration:"وقت تقريبي", requestRide:"اطلب الرحلة", mapKicker:"تخطيط الرحلة", mapTitle:"المسار على الخريطة", mapNote:"عرض تجريبي للمناطق", step02:"الخطوة 02", myTrips:"رحلاتي", refresh:"تحديث", signInTrips:"سجّل الدخول لمتابعة طلباتك.", driverDesk:"مساحة السائق", availableTrips:"الطلبات المتاحة", driverSignIn:"سجّل الدخول بحساب سائق لعرض الطلبات.", trust1Title:"تفاصيل واضحة", trust1Body:"التقدير وحالة الطلب في مكان واحد", trust2Title:"للراكب والسائق", trust2Body:"حسابات وأدوات تناسب كل دور", trust3Title:"بلا مفاجآت", trust3Body:"تقدير قبل إرسال طلب الرحلة", footerNote:"نموذج أولي لمشروع حجز رحلات", chatAssistant:"مساعد الرحلات", chatTitle:"مساعد RideKind", chatSubtitle:"متاح لمساعدتك في رحلتك", chatWelcome:"أهلًا! اسألني عن تقدير الأجرة أو الحجز أو استخدام الموقع.", chatPlaceholder:"اكتب رسالتك...", welcomeBack:"أهلًا بيك", authTitle:"ادخل على حسابك", login:"تسجيل الدخول", register:"إنشاء حساب", fullName:"الاسم الكامل", email:"البريد الإلكتروني", phone:"رقم الهاتف", password:"كلمة المرور", accountType:"نوع الحساب", rider:"راكب", driver:"سائق", privacyNote:"بياناتك محفوظة لحسابك وطلباتك فقط.",
    quoteDemo:"معاينة تقديرية", quoteModel:"توقع النموذج", sourceDemo:"معاينة توضيحية", sourceModel:"نموذج الأجرة", modelConnected:"النموذج المدرّب متصل", locationFound:"تم اختيار أقرب منطقة تجريبية لموقعك.", locationFail:"تعذر تحديد الموقع. تحقق من إذن المتصفح.", locationOutside:"النموذج الأولي يغطي مناطق محددة من نيويورك فقط.", needLogin:"سجّل الدخول كراكب لإرسال طلب الرحلة.", requestSent:"تم إرسال طلب الرحلة للسائقين.", cancelled:"تم إلغاء الطلب.", accept:"قبول", reject:"رفض", cancel:"إلغاء الطلب", pending:"بانتظار السائق", accepted:"تم قبول الرحلة", rejected:"مرفوض", cancelledStatus:"ملغي", pickup:"الانطلاق", destination:"الوجهة", when:"الموعد", fare:"الأجرة التقديرية", passengersN:"ركاب", noBookings:"لا توجد رحلات لعرضها.", noRequests:"لا توجد طلبات متاحة حاليًا.", decisionDone:"تم تحديث حالة الطلب.", loginSuccess:"تم تسجيل الدخول.", registerSuccess:"تم إنشاء الحساب.", loggedOut:"تم تسجيل الخروج.", selectZones:"اختار منطقتي الانطلاق والوجهة وموعدًا مستقبليًا.", chatError:"حصلت مشكلة في إرسال الرسالة. حاول مرة تانية.", nearApprox:"تم تحديد أقرب منطقة تجريبية إلى موقعك، وقد لا تطابق عنوانك الفعلي.", confirmCancel:"تلغي طلب الرحلة؟", sessionExpired:"انتهت الجلسة. سجّل الدخول مرة أخرى.",
  },
  en: {
    brandTag:"A calmer ride, with clarity", navBook:"Book a ride", navTrips:"My trips", navDriver:"Driver desk", account:"Account", switchLanguage:"التبديل إلى العربية", switchThemeDark:"Enable dark mode", switchThemeLight:"Enable light mode",
    heroEyebrow:"City rides, made simpler", heroTitle:"Your ride starts", heroBody:"Choose a destination, see an estimated fare, and send your request to available drivers. The details are clear before you go.", heroAction:"Start booking", heroPickup:"Pickup", heroDestination:"Destination",
    step01:"STEP 01", bookingTitle:"Your ride details", demoNotice:"Preview pricing until the trained fare model is connected.", pickupLabel:"From", dropoffLabel:"To", useLocation:"Use my current location", locationHint:"We’ll select the nearest demo zone; confirm the TLC zone before estimating.", pickupTime:"Pickup time (New York)", passengers:"Passengers", estimateFare:"Estimate fare", estimatedFare:"Estimated base fare", approxDistance:"Approx. distance", approxDuration:"Approx. time", requestRide:"Request ride", mapKicker:"TRIP PLANNING", mapTitle:"Route on the map", mapNote:"Demo zone preview", step02:"STEP 02", myTrips:"My trips", refresh:"Refresh", signInTrips:"Sign in to follow your requests.", driverDesk:"DRIVER DESK", availableTrips:"Available requests", driverSignIn:"Sign in with a driver account to view requests.", trust1Title:"Clear details", trust1Body:"Estimate and request status in one place", trust2Title:"For riders and drivers", trust2Body:"Accounts and tools for each role", trust3Title:"No surprises", trust3Body:"See an estimate before requesting", footerNote:"Ride booking project prototype", chatAssistant:"Ride assistant", chatTitle:"RideKind assistant", chatSubtitle:"Here to help with your trip", chatWelcome:"Hi! Ask me about fare estimates, booking, or location.", chatPlaceholder:"Type your message...", welcomeBack:"Welcome back", authTitle:"Sign in to your account", login:"Sign in", register:"Create account", fullName:"Full name", email:"Email address", phone:"Phone number", password:"Password", accountType:"Account type", rider:"Rider", driver:"Driver", privacyNote:"Your account details and requests stay with your account.",
    quoteDemo:"Fare preview", quoteModel:"Model estimate", sourceDemo:"Demo preview", sourceModel:"Fare model", modelConnected:"Trained model connected", locationFound:"Nearest demo zone selected for your location.", locationFail:"Could not get your location. Check browser permission.", locationOutside:"This prototype only covers selected New York taxi zones.", needLogin:"Sign in as a rider to submit a request.", requestSent:"Your request was sent to drivers.", cancelled:"Request cancelled.", accept:"Accept", reject:"Decline", cancel:"Cancel request", pending:"Waiting for driver", accepted:"Ride accepted", rejected:"Declined", cancelledStatus:"Cancelled", pickup:"Pickup", destination:"Destination", when:"Pickup time", fare:"Estimated fare", passengersN:"passengers", noBookings:"No trips to show.", noRequests:"No requests are available right now.", decisionDone:"Request status updated.", loginSuccess:"Signed in.", registerSuccess:"Account created.", loggedOut:"Signed out.", selectZones:"Choose pickup, destination, and a future pickup time.", chatError:"Message could not be sent. Please try again.", nearApprox:"Nearest demo zone selected; it may not match your exact address.", confirmCancel:"Cancel this ride request?", sessionExpired:"Session expired. Please sign in again.",
  }
};

Object.assign(copy.ar, {
  statusPending:"بانتظار سائق", statusAccepted:"السائق قبل الطلب", statusEnRoute:"السائق في الطريق", statusInProgress:"الرحلة بدأت", statusCompleted:"اكتملت الرحلة", statusRejected:"السائق اعتذر", statusCancelled:"أُلغي الطلب",
  driverOnWay:"أنا في الطريق", startTrip:"وصلت وبدأت الرحلة", finishTrip:"إنهاء الرحلة وتسجيل الأجرة", tripCompleteTitle:"تأكيد اكتمال الرحلة", tripCompleteHint:"سجّل قيم الرحلة الفعلية من العداد أو الإيصال. الحساب هنا توضيحي وليس تحصيلًا إلكترونيًا.",
  actualFareTitle:"تفاصيل الأجرة الفعلية", baseFareLabel:"الأجرة الأساسية", extraLabel:"إضافات", mtaTaxLabel:"ضريبة MTA", tipLabel:"الإكرامية", tollsLabel:"رسوم الطرق", improvementLabel:"رسوم التحسين", congestionLabel:"رسوم الازدحام", airportLabel:"رسوم المطار", cbdLabel:"رسوم وسط المدينة", passengerPaidLabel:"إجمالي ما دفعه الراكب", driverEarningsLabel:"مستحق السائق", earningsNote:"لا تُخصم أي عمولة؛ مستحق السائق يساوي المبلغ المحصّل.", saveComplete:"تأكيد الإنهاء", close:"إغلاق", fareRecorded:"تم تسجيل اكتمال الرحلة وتفاصيل الأجرة.",
  driverActiveTrips:"سجل رحلاتي", driverActiveEmpty:"لا توجد رحلات لعرضها.",
  declineRide:"اعتذار عن الرحلة", tripDetails:"تفاصيل الرحلة", tripDetailsHelp:"تفاصيل الطلب والحالة والأجرة المسجلة.",
  paymentMethod:"كود طريقة الدفع حسب TLC", paymentMethodName:"طريقة الدفع", cardPayment:"بطاقة", cashPayment:"نقدًا", paymentTypeLabel:"طريقة الدفع المفضلة", riderCard:"بطاقة ائتمان", riderCash:"نقدًا",
  payFlexFare:"0 · أجرة مرنة", payCreditCard:"1 · بطاقة ائتمان", payCash:"2 · نقدًا", payNoCharge:"3 · بدون رسوم", payDispute:"4 · محل نزاع", payUnknown:"5 · غير معروف", payVoided:"6 · رحلة ملغاة",
  tlcTotalLabel:"إجمالي TLC (الإكرامية النقدية مستثناة)", riderPaidLabel:"المبلغ المحصّل من الراكب", riderReceiptTitle:"إيصال رحلتك", riderBaseFareLabel:"أجرة العداد", riderFeesLabel:"الضرائب والرسوم", riderTipLabel:"الإكرامية", riderPaymentNote:"طريقة الدفع تسجل للرحلة فقط؛ لا يتم تحصيل بطاقة داخل هذا النموذج.", paymentNotConfirmed:"غير مؤكد", driverAnalysisTitle:"كشف تحليلي للسائق", paymentCodeLabel:"كود الدفع", tipShareLabel:"الإكرامية من المحصّل", surchargeRatioLabel:"الرسوم إلى الأجرة الأساسية", paymentTypeLegend:"دليل أكواد الدفع في TLC", cashTipNote:"الإكرامية النقدية مستثناة من total_amount في تعريف بيانات TLC.",
  driverAnalyticsTitle:"لوحة الأداء", analyticsHint:"ملخص الرحلات المكتملة المسجلة في حسابك", completedCount:"رحلات مكتملة", confirmedCollection:"تحصيل مؤكد", netEarnings:"مستحقاتك", recordedTips:"إكراميات مسجلة", averageCollection:"متوسط التحصيل", paymentMix:"مزيج طرق الدفع", noCompletedAnalytics:"أكمل رحلات لتظهر مؤشرات الأداء.", componentShare:"من إجمالي التحصيل", quoteFareScope:"ده تقدير الأجرة الأساسية فقط. الإضافات والرسوم الفعلية تظهر في الإيصال النهائي بعد الرحلة.",
  switchAccount:"تبديل الحساب", logout:"تسجيل الخروج", riderShareNote:"النسبة بجوار كل بند توضح حصته من إجمالي ما دفعته.", noCommissionNote:"لا توجد عمولة منصة؛ المبلغ المحصّل بالكامل مستحق للسائق.",
});
Object.assign(copy.en, {
  statusPending:"Waiting for a driver", statusAccepted:"Driver accepted", statusEnRoute:"Driver is on the way", statusInProgress:"Trip in progress", statusCompleted:"Trip completed", statusRejected:"Driver declined", statusCancelled:"Request cancelled",
  driverOnWay:"I'm on the way", startTrip:"Arrived and start trip", finishTrip:"Complete trip and record fare", tripCompleteTitle:"Confirm trip completion", tripCompleteHint:"Enter actual trip amounts from the meter or receipt. This is a demo record, not an online payment.",
  actualFareTitle:"Actual fare details", baseFareLabel:"Base fare", extraLabel:"Extras", mtaTaxLabel:"MTA tax", tipLabel:"Tip", tollsLabel:"Tolls", improvementLabel:"Improvement surcharge", congestionLabel:"Congestion surcharge", airportLabel:"Airport fee", cbdLabel:"CBD congestion fee", passengerPaidLabel:"Total paid by rider", driverEarningsLabel:"Driver earnings", earningsNote:"No commission is deducted; driver earnings equal the amount collected.", saveComplete:"Confirm completion", close:"Close", fareRecorded:"Trip completion and fare details recorded.",
  driverActiveTrips:"My trip history", driverActiveEmpty:"There are no trips to show.",
  declineRide:"Decline ride", tripDetails:"Trip details", tripDetailsHelp:"Request, status, and recorded fare details.",
  paymentMethod:"NYC TLC payment code", paymentMethodName:"Payment method", cardPayment:"Card", cashPayment:"Cash", paymentTypeLabel:"Preferred payment method", riderCard:"Credit card", riderCash:"Cash",
  payFlexFare:"0 · Flex Fare", payCreditCard:"1 · Credit card", payCash:"2 · Cash", payNoCharge:"3 · No charge", payDispute:"4 · Dispute", payUnknown:"5 · Unknown", payVoided:"6 · Voided trip",
  tlcTotalLabel:"TLC total (cash tips excluded)", riderPaidLabel:"Amount collected from rider", riderReceiptTitle:"Your trip receipt", riderBaseFareLabel:"Metered fare", riderFeesLabel:"Taxes and surcharges", riderTipLabel:"Tip", riderPaymentNote:"Payment type is recorded for this trip; this prototype does not charge cards.", paymentNotConfirmed:"Not confirmed", driverAnalysisTitle:"Driver analytics statement", paymentCodeLabel:"Payment code", tipShareLabel:"Tip as share of collected amount", surchargeRatioLabel:"Surcharges / base fare", paymentTypeLegend:"TLC payment type reference", cashTipNote:"Cash tips are excluded from total_amount in the TLC data definition.",
  driverAnalyticsTitle:"Performance dashboard", analyticsHint:"Summary of completed trips recorded on your account", completedCount:"Completed trips", confirmedCollection:"Confirmed collection", netEarnings:"Driver earnings", recordedTips:"Recorded tips", averageCollection:"Average collection", paymentMix:"Payment mix", noCompletedAnalytics:"Complete trips to see your performance metrics.", componentShare:"of collected total", quoteFareScope:"This is the estimated base fare only. Actual extras and charges appear in the final receipt after the trip.",
  switchAccount:"Switch account", logout:"Sign out", riderShareNote:"Each percentage shows that item’s share of the total you paid.", noCommissionNote:"There is no platform commission; the full collected amount is due to the driver.",
});

const savedTheme = localStorage.getItem("ridekind-theme");
const state = {lang: localStorage.getItem("ridekind-language") || "ar", theme: savedTheme || (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light"), token: localStorage.getItem("ridekind-token"), user: null, zones: [], map: null, pickupMarker: null, dropoffMarker: null, route: null, locationMarker: null, quote: null, authMode: "login", bookingCache: new Map(), completionBookingId: null};
const tr = (key) => copy[state.lang][key] || copy.en[key] || key;
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));

function setLanguage(lang) {
  state.lang = lang === "en" ? "en" : "ar";
  localStorage.setItem("ridekind-language", state.lang);
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  const languageTitle = tr("switchLanguage");
  $("#languageToggle").title = languageTitle;
  $("#languageToggle").setAttribute("aria-label", languageTitle);
  const themeTitle = tr(state.theme === "dark" ? "switchThemeLight" : "switchThemeDark");
  $("#themeToggle").title = themeTitle;
  $("#themeToggle").setAttribute("aria-label", themeTitle);
  $$('[data-i18n]').forEach((el) => { el.textContent = tr(el.dataset.i18n); });
  $$('[data-i18n-placeholder]').forEach((el) => { el.placeholder = tr(el.dataset.i18nPlaceholder); });
  renderZones();
  renderQuote();
  renderAccount();
  if (state.user) refreshLists();
}

function setTheme(theme) {
  state.theme = theme === "dark" ? "dark" : "light";
  localStorage.setItem("ridekind-theme", state.theme);
  document.documentElement.dataset.theme = state.theme;
  const title = tr(state.theme === "dark" ? "switchThemeLight" : "switchThemeDark");
  $("#themeToggle").querySelector("use").setAttribute("href", state.theme === "dark" ? "#i-sun" : "#i-moon");
  $("#themeToggle").setAttribute("aria-label", title);
  $("#themeToggle").title = title;
  $("#themeToggle").setAttribute("aria-pressed", String(state.theme === "dark"));
  document.querySelector('meta[name="theme-color"]').content = state.theme === "dark" ? "#101827" : "#102542";
}

async function api(path, options = {}) {
  const headers = new Headers(options.headers || {});
  if (options.body && !(options.body instanceof FormData)) headers.set("Content-Type", "application/json");
  if (state.token) headers.set("Authorization", `Bearer ${state.token}`);
  const response = await fetch(path, {...options, headers});
  let body = {};
  try { body = await response.json(); } catch { /* empty response */ }
  if (!response.ok) {
    if (response.status === 401 && state.token) signOut(false);
    const detail = typeof body.detail === "string" ? body.detail : Array.isArray(body.detail) ? body.detail.map((x) => x.msg).join("; ") : "Request failed";
    throw new Error(detail);
  }
  return body;
}

function formatDate(value) {
  try { return new Intl.DateTimeFormat(state.lang === "ar" ? "ar-EG" : "en-US", {dateStyle:"medium", timeStyle:"short"}).format(new Date(value)); }
  catch { return value; }
}
function money(value) { return new Intl.NumberFormat(state.lang === "ar" ? "ar-EG" : "en-US", {style:"currency", currency:"USD"}).format(Number(value)); }
function showToast(message) { const el = $("#toast"); el.textContent = message; el.classList.add("visible"); clearTimeout(showToast.timer); showToast.timer = setTimeout(() => el.classList.remove("visible"), 3000); }
function setMessage(element, text = "", success = false) { element.textContent = text; element.classList.toggle("success", success); }

function renderZones() {
  if (!state.zones.length) return;
  const previous = {pickup: $("#pickupZone").value, dropoff: $("#dropoffZone").value};
  for (const [selector, previousValue] of [["#pickupZone", previous.pickup], ["#dropoffZone", previous.dropoff]]) {
    const select = $(selector);
    select.innerHTML = state.zones.map((z) => `<option value="${z.id}">${escapeHtml(state.lang === "ar" ? z.name_ar : z.name_en)} · ${escapeHtml(z.borough)}</option>`).join("");
    if (state.zones.some((z) => String(z.id) === previousValue)) select.value = previousValue;
  }
  if (!$("#pickupZone").value) $("#pickupZone").value = "161";
  if (!$("#dropoffZone").value) $("#dropoffZone").value = "132";
  drawRoute();
}
function zone(id) { return state.zones.find((z) => z.id === Number(id)); }
function drawRoute() {
  if (!state.map) return;
  const a = zone($("#pickupZone").value), b = zone($("#dropoffZone").value);
  if (!a || !b) return;
  const p = [a.lat, a.lon], d = [b.lat, b.lon];
  if (state.pickupMarker) state.map.removeLayer(state.pickupMarker);
  if (state.dropoffMarker) state.map.removeLayer(state.dropoffMarker);
  if (state.route) state.map.removeLayer(state.route);
  state.pickupMarker = L.circleMarker(p, {radius:8, color:"#fff", weight:3, fillColor:"#2677c9", fillOpacity:1}).addTo(state.map).bindTooltip(escapeHtml(state.lang === "ar" ? a.name_ar : a.name_en));
  state.dropoffMarker = L.circleMarker(d, {radius:8, color:"#fff", weight:3, fillColor:"#56a891", fillOpacity:1}).addTo(state.map).bindTooltip(escapeHtml(state.lang === "ar" ? b.name_ar : b.name_en));
  state.route = L.polyline([p, d], {color:"#2677c9", weight:4, opacity:.76, dashArray:"8 9"}).addTo(state.map);
  state.map.fitBounds(state.route.getBounds().pad(.35), {maxZoom:13});
}
function initMap() {
  state.map = L.map("map", {scrollWheelZoom:false}).setView([40.741, -73.94], 11);
  const tileUrl = CARTO_BASEMAP_KEY
    ? `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=${encodeURIComponent(CARTO_BASEMAP_KEY)}`
    : "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
  const attribution = CARTO_BASEMAP_KEY
    ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; CARTO'
    : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
  L.tileLayer(tileUrl, {attribution, maxZoom:19}).addTo(state.map);
  drawRoute();
  setTimeout(() => state.map.invalidateSize(), 250);
}
function haversine(a, b) {
  const rad = (n) => n * Math.PI / 180, dLat = rad(b.lat-a.lat), dLon = rad(b.lon-a.lon);
  const h = Math.sin(dLat/2)**2 + Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLon/2)**2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1-h));
}
function useLocation() {
  if (!navigator.geolocation) return showToast(tr("locationFail"));
  navigator.geolocation.getCurrentPosition((position) => {
    const point = {lat:position.coords.latitude, lon:position.coords.longitude};
    const closest = state.zones.reduce((best, candidate) => haversine(point, candidate) < haversine(point, best) ? candidate : best, state.zones[0]);
    if (haversine(point, closest) > 40) return showToast(tr("locationOutside"));
    $("#pickupZone").value = String(closest.id); drawRoute();
    if (state.locationMarker) state.map.removeLayer(state.locationMarker);
    state.locationMarker = L.circleMarker([point.lat, point.lon], {radius:6, color:"#fff", weight:2, fillColor:"#e1a34b", fillOpacity:1}).addTo(state.map).bindTooltip(state.lang === "ar" ? "موقعك الحالي" : "Your location");
    state.map.setView([point.lat, point.lon], 13);
    showToast(`${tr("locationFound")} ${tr("nearApprox")}`);
  }, () => showToast(tr("locationFail")), {enableHighAccuracy:false, timeout:10000, maximumAge:60000});
}

function estimatePayload() {
  return {pickup_zone_id:Number($("#pickupZone").value), dropoff_zone_id:Number($("#dropoffZone").value), passenger_count:Number($("#passengerCount").value), pickup_at:`${$("#pickupAt").value}:00`, payment_type:Number($("#bookingPaymentType").value)};
}
function renderQuote() {
  if (!state.quote) return;
  $("#quoteAmount").textContent = money(state.quote.amount);
  $("#distanceText").textContent = `${Number(state.quote.distance_km).toFixed(1)} km`;
  $("#durationText").textContent = `${Math.round(state.quote.duration_min)} min`;
  $("#quotePaymentType").textContent = paymentTypeLabel($("#bookingPaymentType").value);
  $("#quoteBadge").querySelector("span").textContent = state.quote.is_demo ? tr("quoteDemo") : tr("quoteModel");
  $("#quoteDisclaimer").textContent = state.quote.is_demo ? (state.lang === "ar" ? "قيمة توضيحية وليست سعرًا فعليًا؛ نموذج التوقع المدرّب غير متصل بعد." : "Illustrative only, not a real fare; the trained prediction model is not connected yet.") : tr("modelConnected");
}
async function estimate(event) {
  event?.preventDefault();
  if (!$("#bookingForm").reportValidity()) return;
  try {
    state.quote = await api("/api/estimate", {method:"POST", body:JSON.stringify(estimatePayload())});
    renderQuote(); $("#quoteCard").classList.remove("hidden");
    $("#demoNotice").classList.toggle("hidden", !state.quote.is_demo);
    setMessage($("#bookingMessage"));
  } catch (error) { setMessage($("#bookingMessage"), error.message); }
}
async function submitBooking() {
  if (!state.user || state.user.role !== "rider") { setAuthMode("login"); $("#authModal").classList.remove("hidden"); return setMessage($("#bookingMessage"), tr("needLogin")); }
  try {
    await api("/api/bookings", {method:"POST", body:JSON.stringify(estimatePayload())});
    setMessage($("#bookingMessage"), tr("requestSent"), true); showToast(tr("requestSent"));
    $("#trips").classList.remove("hidden"); await refreshLists(); $("#trips").scrollIntoView({behavior:"smooth", block:"center"});
  } catch (error) { setMessage($("#bookingMessage"), error.message); }
}

function setAuthMode(mode) {
  state.authMode = mode;
  $$(".auth-tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.mode === mode));
  $("#nameField").classList.toggle("hidden", mode !== "register");
  $("#phoneField").classList.toggle("hidden", mode !== "register");
  $("#roleField").classList.toggle("hidden", mode !== "register");
  $("#authName").required = mode === "register"; $("#authPhone").required = mode === "register";
  $("#authPassword").autocomplete = mode === "register" ? "new-password" : "current-password";
  $("#authTitle").textContent = mode === "register" ? tr("register") : tr("authTitle");
  $("#authSubmit").querySelector("span").textContent = tr(mode === "register" ? "register" : "login");
  setMessage($("#authMessage"));
}
function renderAccount() {
  const button = $("#accountButton");
  button.querySelector("span").textContent = state.user ? `${state.user.full_name} · ${tr(state.user.role)}` : tr("account");
  $("#driverNav").classList.toggle("hidden", !state.user || state.user.role !== "driver");
  $("#tripsNav").classList.toggle("hidden", !state.user || state.user.role !== "rider");
  $("#trips").classList.toggle("hidden", !state.user || state.user.role !== "rider");
  $("#driver-panel").classList.toggle("hidden", !state.user || state.user.role !== "driver");
  if (!state.user) { $("#myTripsList").textContent = tr("signInTrips"); $("#driverTripsList").textContent = tr("driverSignIn"); $("#driverActiveTripsList").textContent = tr("driverActiveEmpty"); }
  if (!state.user) closeAccountMenu();
}
async function loadMe() {
  if (!state.token) return;
  try { state.user = await api("/api/auth/me"); if (state.user.preferred_language) setLanguage(state.user.preferred_language); }
  catch { state.token = null; localStorage.removeItem("ridekind-token"); }
}
async function handleAuth(event) {
  event.preventDefault(); if (!$("#authForm").reportValidity()) return;
  const mode = state.authMode;
  const payload = {email:$("#authEmail").value.trim(), password:$("#authPassword").value};
  if (mode === "register") Object.assign(payload, {full_name:$("#authName").value.trim(), phone:$("#authPhone").value.trim(), role:$("input[name=role]:checked").value, preferred_language:state.lang});
  try {
    const result = await api(`/api/auth/${mode}`, {method:"POST", body:JSON.stringify(payload)});
    state.token = result.access_token; state.user = result.user; localStorage.setItem("ridekind-token", state.token);
    setLanguage(state.user.preferred_language || state.lang); $("#authModal").classList.add("hidden"); $("#authForm").reset(); renderAccount(); await refreshLists(); showToast(tr(mode === "register" ? "registerSuccess" : "loginSuccess"));
  } catch (error) { setMessage($("#authMessage"), error.message); }
}
function signOut(notify = true) { state.token = null; state.user = null; localStorage.removeItem("ridekind-token"); renderAccount(); if (notify) showToast(tr("loggedOut")); }

function closeAccountMenu() {
  const menu = $("#accountMenu");
  if (!menu) return;
  menu.classList.add("hidden");
  $("#accountButton").setAttribute("aria-expanded", "false");
}

function statusLabel(status) {
  return ({pending:tr("statusPending"), accepted:tr("statusAccepted"), en_route:tr("statusEnRoute"), in_progress:tr("statusInProgress"), completed:tr("statusCompleted"), rejected:tr("statusRejected"), cancelled:tr("statusCancelled")})[status] || status;
}
const paymentTypeKeys = {0:"payFlexFare", 1:"payCreditCard", 2:"payCash", 3:"payNoCharge", 4:"payDispute", 5:"payUnknown", 6:"payVoided"};
function paymentTypeLabel(code, driverMode = false) {
  const label = tr(paymentTypeKeys[Number(code)] || "paymentNotConfirmed");
  return driverMode ? label : label.replace(/^\d+\s*[·.]\s*/, "");
}
function settlementDetails(item, driverMode = false) {
  if (item.actual_total == null) return "";
  const parts = [
    ["baseFareLabel", item.actual_base_fare], ["extraLabel", item.actual_extra], ["mtaTaxLabel", item.actual_mta_tax],
    ["tollsLabel", item.actual_tolls], ["tipLabel", item.actual_tip], ["improvementLabel", item.actual_improvement_surcharge],
    ["congestionLabel", item.actual_congestion_surcharge], ["airportLabel", item.actual_airport_fee], ["cbdLabel", item.actual_cbd_congestion_fee],
  ].map(([key, amount]) => [key, Number(amount || 0)]);
  const base = parts[0][1];
  const tip = parts.find(([key]) => key === "tipLabel")[1];
  const fees = parts.filter(([key]) => key !== "baseFareLabel" && key !== "tipLabel").reduce((sum, [, amount]) => sum + amount, 0);
  const collected = item.rider_paid_total == null ? null : Number(item.rider_paid_total);
  const earnings = item.driver_earnings == null ? null : Number(item.driver_earnings);
  const paymentLabel = paymentTypeLabel(item.payment_type, driverMode);
  const shareOfTotal = (amount) => collected > 0 ? `${(amount / collected * 100).toFixed(1)}% ${tr("componentShare")}` : "—";
  if (!driverMode) {
    const riderRows = parts.filter(([, amount]) => amount > 0).map(([key, amount]) => `<div><span>${tr(key)} <small class="line-share">${shareOfTotal(amount)}</small></span><b>${money(amount)}</b></div>`).join("");
    const paidText = collected == null ? tr("paymentNotConfirmed") : money(collected);
    return `<section class="settlement-details rider-receipt"><h4>${tr("riderReceiptTitle")}</h4><div class="settlement-lines"><div><span>${tr("paymentMethodName")}</span><b>${paymentLabel}</b></div>${riderRows}<div class="settlement-total"><span>${tr("riderPaidLabel")}</span><b>${paidText}</b></div></div><small>${tr("riderShareNote")} ${tr("riderPaymentNote")}${Number(item.payment_type) === 2 ? ` ${tr("cashTipNote")}` : ""}</small></section>`;
  }
  const rows = parts.filter(([key, amount]) => key === "baseFareLabel" || amount > 0).map(([key, amount]) => `<div><span>${tr(key)} <small class="line-share">${shareOfTotal(amount)}</small></span><b>${money(amount)}</b></div>`).join("");
  const analysisDenom = Math.max(collected || 0, 0.01);
  const tipShare = collected == null ? "—" : `${(tip / analysisDenom * 100).toFixed(1)}%`;
  const feeRatio = base > 0 ? `${(fees / base * 100).toFixed(1)}%` : "—";
  const composition = Math.max(base + fees + tip, 0.01);
  const baseWidth = Math.max(0, base / composition * 100);
  const feesWidth = Math.max(0, fees / composition * 100);
  const tipWidth = Math.max(0, tip / composition * 100);
  const allTypes = Object.entries(paymentTypeKeys).map(([code, key]) => `<span><b>${code}</b>${tr(key).replace(/^\d+\s*[·.]\s*/, "")}</span>`).join("");
  return `<section class="settlement-details driver-statement"><h4>${tr("driverAnalysisTitle")}</h4><div class="driver-analysis-grid"><div><small>${tr("paymentCodeLabel")}</small><strong>${paymentLabel}</strong></div><div><small>${tr("tipShareLabel")}</small><strong>${tipShare}</strong></div><div><small>${tr("surchargeRatioLabel")}</small><strong>${feeRatio}</strong></div></div><div class="fare-composition" aria-label="Fare composition"><i style="width:${baseWidth.toFixed(2)}%"></i><i style="width:${feesWidth.toFixed(2)}%"></i><i style="width:${tipWidth.toFixed(2)}%"></i></div><div class="composition-legend"><span>${tr("baseFareLabel")}</span><span>${tr("riderFeesLabel")}</span><span>${tr("tipLabel")}</span></div><div class="settlement-lines">${rows}<div class="settlement-total"><span>${tr("tlcTotalLabel")}</span><b>${money(item.actual_total)}</b></div><div><span>${tr("riderPaidLabel")}</span><b>${collected == null ? tr("paymentNotConfirmed") : money(collected)}</b></div><div class="settlement-net"><span>${tr("driverEarningsLabel")}</span><b>${earnings == null ? tr("paymentNotConfirmed") : money(earnings)}</b></div></div>${Number(item.payment_type) === 2 ? `<small>${tr("cashTipNote")}</small>` : ""}<details class="payment-type-legend"><summary>${tr("paymentTypeLegend")}</summary><div>${allTypes}</div></details><small>${tr("noCommissionNote")}</small></section>`;
}
function renderDriverAnalytics(bookings) {
  const completed = bookings.filter((item) => item.status === "completed");
  const target = $("#driverAnalytics");
  if (!completed.length) { target.innerHTML = `<div class="analytics-empty">${tr("noCompletedAnalytics")}</div>`; return; }
  const known = completed.filter((item) => item.rider_paid_total != null);
  const sum = (key, rows = completed) => rows.reduce((total, item) => total + Number(item[key] || 0), 0);
  const paid = sum("rider_paid_total", known);
  const netRows = completed.filter((item) => item.driver_earnings != null);
  const net = sum("driver_earnings", netRows);
  const tips = sum("actual_tip");
  const average = known.length ? paid / known.length : 0;
  const mix = Object.entries(paymentTypeKeys).map(([code, key]) => ({code, label:tr(key).replace(/^\d+\s*[·.]\s*/, ""), count:completed.filter((item) => Number(item.payment_type) === Number(code)).length})).filter((item) => item.count > 0);
  const mixHtml = mix.map((item) => `<span><b>${item.code}</b>${item.label}<strong>${item.count}</strong></span>`).join("");
  target.innerHTML = `<div class="driver-analytics-head"><div><span class="section-kicker">${tr("driverAnalyticsTitle")}</span><small>${tr("analyticsHint")}</small></div><span class="analytics-completed-count">${completed.length}</span></div><div class="driver-metrics-grid"><article><small>${tr("confirmedCollection")}</small><strong>${money(paid)}</strong><span>${known.length}/${completed.length} ${state.lang === "ar" ? "مؤكد" : "confirmed"}</span></article><article><small>${tr("netEarnings")}</small><strong>${money(net)}</strong><span>${netRows.length} ${state.lang === "ar" ? "رحلة محسوبة" : "settled trips"}</span></article><article><small>${tr("recordedTips")}</small><strong>${money(tips)}</strong><span>${tr("tipShareLabel")}</span></article><article><small>${tr("averageCollection")}</small><strong>${money(average)}</strong><span>${known.length} ${state.lang === "ar" ? "تحصيلات معروفة" : "known collections"}</span></article></div><div class="payment-mix"><small>${tr("paymentMix")}</small><div>${mixHtml || "—"}</div></div>`;
}
function bookingCard(item, driverMode = false) {
  const pickup = state.lang === "ar" ? zone(item.pickup_zone_id)?.name_ar : item.pickup_zone_name;
  const dropoff = state.lang === "ar" ? zone(item.dropoff_zone_id)?.name_ar : item.dropoff_zone_name;
  const id = escapeHtml(item.id);
  let actions = "";
  if (driverMode && item.status === "pending") actions = `<div class="decision-actions"><button class="accept" data-decision="true" data-id="${id}">${tr("accept")}</button><button class="reject" data-decision="false" data-id="${id}">${tr("declineRide")}</button></div>`;
  else if (driverMode && item.status === "accepted") actions = `<div class="decision-actions"><button class="accept" data-status="en_route" data-id="${id}">${tr("driverOnWay")}</button></div>`;
  else if (driverMode && item.status === "en_route") actions = `<div class="decision-actions"><button class="accept" data-status="in_progress" data-id="${id}">${tr("startTrip")}</button></div>`;
  else if (driverMode && item.status === "in_progress") actions = `<div class="decision-actions"><button class="accept" data-complete="${id}">${tr("finishTrip")}</button></div>`;
  else if (!driverMode && item.status === "pending") actions = `<div class="decision-actions"><button class="reject" data-cancel="${id}">${tr("cancel")}</button></div>`;
  const person = driverMode ? item.rider_name : item.driver_name;
  const paymentLine = item.actual_total == null && item.payment_type != null ? `<small>${escapeHtml(driverMode ? tr("paymentCodeLabel") : tr("paymentMethodName"))}: ${escapeHtml(paymentTypeLabel(item.payment_type, driverMode))}</small>` : "";
  return `<article class="booking-item"><div class="booking-item-main"><div class="booking-route-heading"><strong>${escapeHtml(pickup || item.pickup_zone_name)} → ${escapeHtml(dropoff || item.dropoff_zone_name)}</strong><span class="booking-status ${escapeHtml(item.status)}">${escapeHtml(statusLabel(item.status))}</span></div><small>${escapeHtml(tr("when"))}: ${escapeHtml(formatDate(item.pickup_at))} · ${item.passenger_count} ${escapeHtml(tr("passengersN"))}</small><small>${escapeHtml(tr("fare"))}: ${escapeHtml(money(item.estimated_fare))}${person ? ` · ${escapeHtml(person)}` : ""}</small>${paymentLine}${settlementDetails(item, driverMode)}</div><div class="booking-card-tools">${actions}<button class="trip-details-button" data-details="${id}">${tr("tripDetails")}</button></div></article>`;
}
function openTripDetails(id) {
  const item = state.bookingCache.get(id);
  if (!item) return;
  const pickup = state.lang === "ar" ? zone(item.pickup_zone_id)?.name_ar : item.pickup_zone_name;
  const dropoff = state.lang === "ar" ? zone(item.dropoff_zone_id)?.name_ar : item.dropoff_zone_name;
  const personLabel = state.user?.role === "driver" ? tr("rider") : tr("driver");
  const personName = state.user?.role === "driver" ? item.rider_name : item.driver_name;
  $("#tripDetailsContent").innerHTML = `<div class="trip-detail-status booking-status ${escapeHtml(item.status)}">${escapeHtml(statusLabel(item.status))}</div><div class="trip-detail-route"><span>${escapeHtml(pickup || item.pickup_zone_name)}</span><svg class="icon"><use href="#i-arrow"/></svg><span>${escapeHtml(dropoff || item.dropoff_zone_name)}</span></div><div class="trip-detail-grid"><div><small>${escapeHtml(tr("when"))}</small><strong>${escapeHtml(formatDate(item.pickup_at))}</strong></div><div><small>${escapeHtml(tr("passengers"))}</small><strong>${item.passenger_count}</strong></div><div><small>${escapeHtml(personLabel)}</small><strong>${escapeHtml(personName || "—")}</strong></div><div><small>${escapeHtml(tr("fare"))}</small><strong>${escapeHtml(money(item.estimated_fare))}</strong></div>${item.payment_type != null ? `<div><small>${escapeHtml(state.user?.role === "driver" ? tr("paymentCodeLabel") : tr("paymentMethodName"))}</small><strong>${escapeHtml(paymentTypeLabel(item.payment_type, state.user?.role === "driver"))}</strong></div>` : ""}</div>${item.driver_note ? `<p class="trip-driver-note">${escapeHtml(item.driver_note)}</p>` : ""}${settlementDetails(item, state.user?.role === "driver")}`;
  $("#tripDetailModal").classList.remove("hidden");
}
async function refreshLists() {
  if (!state.user || !state.token) return;
  const myList = $("#myTripsList");
  try {
    const mine = await api("/api/bookings/mine");
    state.bookingCache = new Map(mine.map((booking) => [booking.id, booking]));
    if (state.user.role === "rider") {
      myList.classList.toggle("empty-state", !mine.length); myList.innerHTML = mine.length ? mine.map((b) => bookingCard(b)).join("") : tr("noBookings");
    }
    if (state.user.role === "driver") {
      const available = await api("/api/driver/bookings"); const target = $("#driverTripsList");
      available.forEach((booking) => state.bookingCache.set(booking.id, booking));
      target.classList.toggle("empty-state", !available.length); target.innerHTML = available.length ? available.map((b) => bookingCard(b, true)).join("") : tr("noRequests");
      renderDriverAnalytics(mine);
      const active = $("#driverActiveTripsList");
      active.classList.toggle("empty-state", !mine.length); active.innerHTML = mine.length ? mine.map((b) => bookingCard(b, true)).join("") : tr("driverActiveEmpty");
    }
  } catch (error) { if (error.message !== "Authentication required") showToast(error.message); }
}
async function decideBooking(id, accepted) {
  try { await api(`/api/driver/bookings/${encodeURIComponent(id)}/decision`, {method:"POST", body:JSON.stringify({accepted})}); showToast(tr("decisionDone")); await refreshLists(); }
  catch (error) { showToast(error.message); }
}
async function setTripStatus(id, status) {
  try { await api(`/api/driver/bookings/${encodeURIComponent(id)}/status`, {method:"POST", body:JSON.stringify({status})}); await refreshLists(); showToast(tr(status === "en_route" ? "statusEnRoute" : "statusInProgress")); }
  catch (error) { showToast(error.message); }
}
function settlementPayload() {
  return {
    base_fare:Number($("#finalBaseFare").value), extra:Number($("#finalExtra").value || 0), mta_tax:Number($("#finalMtaTax").value || 0),
    tip:Number($("#finalTip").value || 0), tolls:Number($("#finalTolls").value || 0), improvement_surcharge:Number($("#finalImprovement").value || 0),
    congestion_surcharge:Number($("#finalCongestion").value || 0), airport_fee:Number($("#finalAirport").value || 0), cbd_congestion_fee:Number($("#finalCbd").value || 0), payment_type:Number($("#finalPaymentType").value),
  };
}
function renderSettlementPreview() {
  const values = settlementPayload();
  const componentTotal = [values.base_fare, values.extra, values.mta_tax, values.tip, values.tolls, values.improvement_surcharge, values.congestion_surcharge, values.airport_fee, values.cbd_congestion_fee].reduce((sum, value) => sum + (Number.isFinite(value) ? value : 0), 0);
  const type = values.payment_type;
  const noCharge = [3, 6].includes(type);
  const unresolved = [4, 5].includes(type);
  const tlcTotal = noCharge ? 0 : componentTotal - (type === 2 ? values.tip : 0);
  const collected = unresolved ? null : noCharge ? 0 : componentTotal;
  const earnings = unresolved ? null : collected;
  $("#finalTlcTotal").textContent = money(tlcTotal);
  $("#finalTotal").textContent = collected == null ? tr("paymentNotConfirmed") : money(collected);
  $("#finalDriverEarnings").textContent = earnings == null ? tr("paymentNotConfirmed") : money(earnings);
}
function openCompletionModal(id) {
  const booking = state.bookingCache.get(id);
  state.completionBookingId = id;
  $("#completionForm").reset();
  $("#finalBaseFare").value = Number(booking?.estimated_fare || 0).toFixed(2);
  $("#finalPaymentType").value = String(booking?.payment_type ?? 1);
  renderSettlementPreview();
  $("#completionModal").classList.remove("hidden");
}
async function submitCompletion(event) {
  event.preventDefault();
  if (!state.completionBookingId || !$("#completionForm").reportValidity()) return;
  try {
    await api(`/api/driver/bookings/${encodeURIComponent(state.completionBookingId)}/complete`, {method:"POST", body:JSON.stringify(settlementPayload())});
    $("#completionModal").classList.add("hidden"); state.completionBookingId = null;
    showToast(tr("fareRecorded")); await refreshLists();
  } catch (error) { showToast(error.message); }
}
async function cancelBooking(id) {
  if (!window.confirm(tr("confirmCancel"))) return;
  try { await api(`/api/bookings/${encodeURIComponent(id)}/cancel`, {method:"POST"}); showToast(tr("cancelled")); await refreshLists(); }
  catch (error) { showToast(error.message); }
}

function appendChat(text, kind) { const node = document.createElement("div"); node.className = `message ${kind === "user" ? "user-message" : "assistant-message"}`; node.textContent = text; $("#chatMessages").append(node); $("#chatMessages").scrollTop = $("#chatMessages").scrollHeight; }
async function sendChat(event) {
  event.preventDefault(); const input = $("#chatInput"), message = input.value.trim(); if (!message) return;
  appendChat(message, "user"); input.value = "";
  try { const result = await api("/api/chat", {method:"POST", body:JSON.stringify({message, language:state.lang})}); appendChat(result.reply, "assistant"); }
  catch { appendChat(tr("chatError"), "assistant"); }
}

async function init() {
  setTheme(state.theme);
  setLanguage(state.lang);
  $("#languageToggle").addEventListener("click", async () => {
    setLanguage(state.lang === "ar" ? "en" : "ar");
    if (state.token) {
      try { state.user = await api("/api/auth/language", {method:"POST", body:JSON.stringify({preferred_language:state.lang})}); renderAccount(); }
      catch (error) { showToast(error.message); }
    }
  });
  $("#themeToggle").addEventListener("click", () => setTheme(state.theme === "dark" ? "light" : "dark"));
  $("#bookingForm").addEventListener("submit", estimate);
  $("#bookingPaymentType").addEventListener("change", () => { if (state.quote) renderQuote(); });
  $("#submitBooking").addEventListener("click", submitBooking);
  $("#pickupZone").addEventListener("change", drawRoute); $("#dropoffZone").addEventListener("change", drawRoute);
  $("#useLocation").addEventListener("click", useLocation); $("#mapLocate").addEventListener("click", useLocation);
  $("#accountButton").addEventListener("click", () => {
    if (!state.user) { setAuthMode("login"); $("#authModal").classList.remove("hidden"); $("#authEmail").focus(); return; }
    const menu = $("#accountMenu");
    menu.classList.toggle("hidden");
    $("#accountButton").setAttribute("aria-expanded", String(!menu.classList.contains("hidden")));
  });
  $("#switchAccountButton").addEventListener("click", () => {
    closeAccountMenu(); signOut(false); setAuthMode("login"); $("#authForm").reset();
    $("#authEmail").value = ""; $("#authPassword").value = ""; $("#authModal").classList.remove("hidden"); $("#authEmail").focus();
  });
  $("#signOutButton").addEventListener("click", () => { closeAccountMenu(); signOut(); });
  document.addEventListener("click", (event) => { if (!event.target.closest("#accountArea")) closeAccountMenu(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeAccountMenu(); });
  $("#authClose").addEventListener("click", () => $("#authModal").classList.add("hidden"));
  $("#authModal").addEventListener("click", (event) => { if (event.target.id === "authModal") event.currentTarget.classList.add("hidden"); });
  $$(".auth-tab").forEach((tab) => tab.addEventListener("click", () => setAuthMode(tab.dataset.mode)));
  $("#authForm").addEventListener("submit", handleAuth);
  $("#refreshTrips").addEventListener("click", refreshLists); $("#refreshDriver").addEventListener("click", refreshLists);
  $("#myTripsList").addEventListener("click", (event) => { const cancelButton = event.target.closest("[data-cancel]"); const detailButton = event.target.closest("[data-details]"); if (cancelButton) cancelBooking(cancelButton.dataset.cancel); else if (detailButton) openTripDetails(detailButton.dataset.details); });
  const driverActionHandler = (event) => {
    const statusButton = event.target.closest("[data-status]");
    const completeButton = event.target.closest("[data-complete]");
    const decisionButton = event.target.closest("[data-decision]");
    const detailButton = event.target.closest("[data-details]");
    if (statusButton) setTripStatus(statusButton.dataset.id, statusButton.dataset.status);
    else if (completeButton) openCompletionModal(completeButton.dataset.complete);
    else if (decisionButton) decideBooking(decisionButton.dataset.id, decisionButton.dataset.decision === "true");
    else if (detailButton) openTripDetails(detailButton.dataset.details);
  };
  $("#driverTripsList").addEventListener("click", driverActionHandler);
  $("#driverActiveTripsList").addEventListener("click", driverActionHandler);
  $("#completionForm").addEventListener("submit", submitCompletion);
  $$(".settlement-input").forEach((input) => { input.addEventListener("input", renderSettlementPreview); input.addEventListener("change", renderSettlementPreview); });
  $("#completionClose").addEventListener("click", () => $("#completionModal").classList.add("hidden"));
  $("#completionModal").addEventListener("click", (event) => { if (event.target.id === "completionModal") event.currentTarget.classList.add("hidden"); });
  $("#tripDetailClose").addEventListener("click", () => $("#tripDetailModal").classList.add("hidden"));
  $("#tripDetailModal").addEventListener("click", (event) => { if (event.target.id === "tripDetailModal") event.currentTarget.classList.add("hidden"); });
  $("#chatLauncher").addEventListener("click", () => { $("#chatPanel").classList.toggle("hidden"); if (!$("#chatPanel").classList.contains("hidden")) $("#chatInput").focus(); });
  $("#chatClose").addEventListener("click", () => $("#chatPanel").classList.add("hidden")); $("#chatForm").addEventListener("submit", sendChat);
  const nycParts = (date) => Object.fromEntries(new Intl.DateTimeFormat("en-CA", {timeZone:"America/New_York", year:"numeric", month:"2-digit", day:"2-digit", hour:"2-digit", minute:"2-digit", hourCycle:"h23"}).formatToParts(date).filter((part) => part.type !== "literal").map((part) => [part.type, part.value]));
  const parts = nycParts(new Date(Date.now() + 60 * 60 * 1000)); const minPickup = `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`; $("#pickupAt").value = minPickup; $("#pickupAt").min = minPickup;
  try { state.zones = await api("/api/zones"); renderZones(); initMap(); } catch (error) { setMessage($("#bookingMessage"), error.message); }
  await loadMe(); renderAccount(); await refreshLists(); setAuthMode("login");
  window.setInterval(() => { if (document.visibilityState === "visible" && state.user) refreshLists(); }, 12000);
}

document.addEventListener("DOMContentLoaded", init);
