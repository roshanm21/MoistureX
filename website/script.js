if (localStorage.getItem("loggedin") != "yes") {
  window.location.href = "login.html";
}

let firebaseUrl = "";

let latitude = 20.30;
let longitude = 85.82;
let placeName = "Bhubaneswar";

if (localStorage.getItem("lat") != null) {
  latitude = Number(localStorage.getItem("lat"));
  longitude = Number(localStorage.getItem("lon"));
}
if (localStorage.getItem("place") != null) {
  placeName = localStorage.getItem("place");
}

let dryValue = 3200;
let wetValue = 1400;
let pulsesPerLitre = 98 * 60;

let pumpOn = false;
let busy = false;
let soilRaw = 2650;
let current = 0;
let voltage = 5.0;
let flowRate = 0;
let flowHz = 0;
let totalPulses = 0;
let runLitres = 0;
let targetLitres = 0;
let startTime = "-";
let runBy = "";
let soilWasDry = false;
let filterType = "all";
let speed = 1;
let rainTest = false;
let rainChance = 0;
let rainSkipped = false;
let noFlowSeconds = 0;
let demoNoWater = false;

let mode = localStorage.getItem("mode");
if (mode == null) {
  mode = "auto";
}

let setup = JSON.parse(localStorage.getItem("setup"));
if (setup == null) {
  setup = {
    size: 0.05,
    unit: "sqm",
    soil: "loamy",
    crop: "vegetable",
    flow: 1.2,
    saved: false
  };
}

let lang = localStorage.getItem("lang");
if (lang == null) {
  lang = "en";
}

let today = new Date().toDateString();
if (localStorage.getItem("day") != today) {
  localStorage.setItem("day", today);
  localStorage.setItem("runSeconds", 0);
  localStorage.setItem("waterUsed", 0);
  localStorage.setItem("unitsUsed", 0);
  localStorage.setItem("pulses", 0);
}

let runSeconds = Number(localStorage.getItem("runSeconds"));
let waterUsed = Number(localStorage.getItem("waterUsed"));
let unitsUsed = Number(localStorage.getItem("unitsUsed"));
totalPulses = Number(localStorage.getItem("pulses"));

let logs = JSON.parse(localStorage.getItem("logs"));
if (logs == null) {
  logs = [];
}

let words = {
  en: {
    t_pump: "Pump status",
    t_soil: "Soil moisture",
    t_raw: "Sensor value",
    t_flowcard: "Flow sensor (YF-S401)",
    t_signal: "Sensor signal",
    t_pulses: "pulses",
    t_flow: "Flow",
    t_motor: "Motor",
    t_thisrun: "This run",
    t_runtime: "Motor runtime today",
    t_water: "Water used today",
    t_units: "Electricity today",
    t_rain: "Rain chance (24 h)",
    t_chart: "Pump ON / OFF and soil moisture",
    t_chartnote: "updates every 5 seconds",
    t_log: "Activity log",
    l_land: "Land size",
    l_soiltype: "Soil type",
    l_crop: "Crop",
    l_pumpflow: "Pump flow",
    l_result: "Water per turn",
    savebtn: "Save",
    startbtn: "Start Motor",
    stopbtn: "Stop Motor",
    autobtn: "Auto",
    manualbtn: "Manual",
    logoutbtn: "Logout",
    homebtn: "Home",
    clearbtn: "Clear",
    f_all: "All",
    f_pump: "Pump",
    f_issue: "Issues",
    langbtn: "ଓଡ଼ିଆ",
    on: "ON",
    off: "OFF",
    fault: "FAULT",
    running: "Motor is running",
    runningauto: "Running by itself (auto)",
    since: "since",
    stopped: "Motor is stopped",
    waitauto: "Auto: waiting for dry soil",
    starting: "Starting motor... ",
    stopping: "Stopping motor... ",
    dry: "Dry",
    good: "Good",
    wet: "Wet",
    autobelow: "auto below",
    pumpline: "Pump (ON/OFF)",
    soilline: "Soil moisture %",
    nolog: "No activity yet",
    apinote: "Open-Meteo API",
    testnote: "test value",
    about: "about",
    at: "at",
    pumpname: "Pump Point 01"
  },
  or: {
    t_pump: "ପମ୍ପ ସ୍ଥିତି",
    t_soil: "ମାଟି ଆର୍ଦ୍ରତା",
    t_raw: "ସେନ୍ସର ମାନ",
    t_flowcard: "ପ୍ରବାହ ସେନ୍ସର (YF-S401)",
    t_signal: "ସେନ୍ସର ସିଗନାଲ",
    t_pulses: "ପଲ୍ସ",
    t_flow: "ପାଣି ପ୍ରବାହ",
    t_motor: "ମୋଟର",
    t_thisrun: "ଏହି ଥର",
    t_runtime: "ଆଜି ମୋଟର ଚାଲିବା ସମୟ",
    t_water: "ଆଜି ବ୍ୟବହୃତ ପାଣି",
    t_units: "ଆଜି ବିଦ୍ୟୁତ",
    t_rain: "ବର୍ଷା ସମ୍ଭାବନା (୨୪ ଘଣ୍ଟା)",
    t_chart: "ପମ୍ପ ଚାଲୁ / ବନ୍ଦ ଏବଂ ମାଟି ଆର୍ଦ୍ରତା",
    t_chartnote: "ପ୍ରତି ୫ ସେକେଣ୍ଡରେ ଅପଡେଟ",
    t_log: "କାର୍ଯ୍ୟ ତାଲିକା",
    l_land: "ଜମି ପରିମାଣ",
    l_soiltype: "ମାଟି ପ୍ରକାର",
    l_crop: "ଫସଲ",
    l_pumpflow: "ପମ୍ପ ପ୍ରବାହ",
    l_result: "ପ୍ରତି ଥର ପାଣି",
    savebtn: "ସେଭ୍",
    startbtn: "ମୋଟର ଚାଲୁ କରନ୍ତୁ",
    stopbtn: "ମୋଟର ବନ୍ଦ କରନ୍ତୁ",
    autobtn: "ଅଟୋ",
    manualbtn: "ମାନୁଆଲ",
    logoutbtn: "ଲଗଆଉଟ୍",
    homebtn: "ମୂଳ ପୃଷ୍ଠା",
    clearbtn: "ସଫା",
    f_all: "ସବୁ",
    f_pump: "ପମ୍ପ",
    f_issue: "ସମସ୍ୟା",
    langbtn: "English",
    on: "ଚାଲୁ",
    off: "ବନ୍ଦ",
    fault: "ତ୍ରୁଟି",
    running: "ମୋଟର ଚାଲୁଛି",
    runningauto: "ନିଜେ ଚାଲୁଛି (ଅଟୋ)",
    since: "ଆରମ୍ଭ",
    stopped: "ମୋଟର ବନ୍ଦ ଅଛି",
    waitauto: "ଅଟୋ: ମାଟି ଶୁଖିବା ପାଇଁ ଅପେକ୍ଷା",
    starting: "ମୋଟର ଚାଲୁ ହେଉଛି... ",
    stopping: "ମୋଟର ବନ୍ଦ ହେଉଛି... ",
    dry: "ଶୁଖିଲା",
    good: "ଠିକ୍",
    wet: "ଓଦା",
    autobelow: "ଅଟୋ ଚାଲୁ",
    pumpline: "ପମ୍ପ (ଚାଲୁ/ବନ୍ଦ)",
    soilline: "ମାଟି ଆର୍ଦ୍ରତା %",
    nolog: "ଏପର୍ଯ୍ୟନ୍ତ କିଛି ନାହିଁ",
    apinote: "Open-Meteo API",
    testnote: "ପରୀକ୍ଷା ମାନ",
    about: "ପ୍ରାୟ",
    at: "ରେ",
    pumpname: "ପମ୍ପ ପଏଣ୍ଟ ୦୧"
  }
};

function getTime() {
  let d = new Date();
  let h = d.getHours();
  let m = d.getMinutes();
  if (h < 10) h = "0" + h;
  if (m < 10) m = "0" + m;
  return h + ":" + m;
}

function getFullTime() {
  let d = new Date();
  let s = d.getSeconds();
  if (s < 10) s = "0" + s;
  return getTime() + ":" + s;
}

function showClock() {
  document.getElementById("clock").innerHTML = new Date().toLocaleDateString() + "  " + getFullTime();
}

function niceLitres(l) {
  if (l >= 100) {
    return Math.round(l).toLocaleString("en-IN") + " L";
  }
  return l.toFixed(1) + " L";
}

function niceMinutes(min) {
  if (min < 60) {
    return min.toFixed(1) + " min";
  }
  let h = Math.floor(min / 60);
  let m = Math.round(min % 60);
  return h + " h " + m + " min";
}

function showLang() {
  let w = words[lang];
  let ids = ["t_pump", "t_soil", "t_raw", "t_flowcard", "t_signal", "t_pulses", "t_flow", "t_motor", "t_thisrun", "t_runtime", "t_water", "t_units", "t_rain", "t_chart", "t_chartnote", "t_log", "l_land", "l_soiltype", "l_crop", "l_pumpflow", "l_result", "savebtn", "startbtn", "stopbtn", "autobtn", "manualbtn", "logoutbtn", "homebtn", "clearbtn", "f_all", "f_pump", "f_issue", "langbtn"];
  for (let i = 0; i < ids.length; i++) {
    document.getElementById(ids[i]).innerHTML = w[ids[i]];
  }
  if (myChart) {
    myChart.data.datasets[0].label = w.pumpline;
    myChart.data.datasets[1].label = w.soilline;
    myChart.update();
  }
  showPump();
  showSoil();
  showLog();
  showRainNote();
  showPlace();
  showSetupResult();
}

function changeLang() {
  if (lang == "en") {
    lang = "or";
  } else {
    lang = "en";
  }
  localStorage.setItem("lang", lang);
  showLang();
}

function logout() {
  localStorage.removeItem("loggedin");
  window.location.href = "login.html";
}

function addLog(type, textEn, textOr) {
  let item = {
    type: type,
    en: textEn,
    or: textOr,
    time: new Date().toLocaleDateString() + " " + getFullTime()
  };
  logs.unshift(item);
  if (logs.length > 100) {
    logs.pop();
  }
  localStorage.setItem("logs", JSON.stringify(logs));
  showLog();
}

function showLog() {
  let list = document.getElementById("loglist");
  let html = "";
  for (let i = 0; i < logs.length; i++) {
    let item = logs[i];
    if (filterType == "all" || filterType == item.type) {
      let text = item.en;
      if (lang == "or") {
        text = item.or;
      }
      html = html + '<div class="logitem ' + item.type + '"><div>' + text + '</div><div class="logtime">' + item.time + '</div></div>';
    }
  }
  if (html == "") {
    html = '<p class="grey">' + words[lang].nolog + '</p>';
  }
  list.innerHTML = html;
}

function filterLog(type) {
  filterType = type;
  document.getElementById("f_all").className = "filter";
  document.getElementById("f_pump").className = "filter";
  document.getElementById("f_issue").className = "filter";
  document.getElementById("f_" + type).className = "filter active";
  showLog();
}

function clearLog() {
  if (confirm("Clear all log entries?")) {
    logs = [];
    localStorage.setItem("logs", JSON.stringify(logs));
    showLog();
  }
}

function getArea() {
  let size = Number(setup.size);
  if (setup.unit == "acre") return size * 4046.86;
  if (setup.unit == "decimal") return size * 40.47;
  if (setup.unit == "hectare") return size * 10000;
  return size;
}

function getDepth() {
  if (setup.crop == "paddy") return 50;
  if (setup.soil == "sandy") return 25;
  if (setup.soil == "clay") return 55;
  return 45;
}

function getDryLimit() {
  if (setup.crop == "paddy") return 60;
  if (setup.soil == "sandy") return 40;
  if (setup.soil == "clay") return 30;
  return 35;
}

function getWaterNeeded() {
  return getArea() * getDepth() / 0.7;
}

function getMinutesNeeded() {
  let f = Number(setup.flow);
  if (f <= 0) {
    f = 1.2;
  }
  return getWaterNeeded() / f;
}

function fillSetupForm() {
  document.getElementById("landsize").value = setup.size;
  document.getElementById("landunit").value = setup.unit;
  document.getElementById("soiltype").value = setup.soil;
  document.getElementById("crop").value = setup.crop;
  document.getElementById("pumpflow").value = setup.flow;
  if (setup.saved) {
    document.getElementById("setupcard").className = "card setup";
  } else {
    document.getElementById("setupcard").className = "card setup needed";
  }
}

function showSetupResult() {
  let w = words[lang];
  document.getElementById("needwater").innerHTML = niceLitres(getWaterNeeded());
  document.getElementById("needtime").innerHTML = w.about + " " + niceMinutes(getMinutesNeeded()) + " " + w.at + " " + Number(setup.flow).toFixed(1) + " L/min";
  document.getElementById("autonote").innerHTML = "· " + w.autobelow + " " + getDryLimit() + "%";
}

function saveSetup() {
  let size = Number(document.getElementById("landsize").value);
  let flow = Number(document.getElementById("pumpflow").value);
  if (size <= 0) {
    alert("Please enter land size");
    return;
  }
  if (flow <= 0) {
    alert("Please enter pump flow (check it with the flow sensor)");
    return;
  }
  setup.size = size;
  setup.unit = document.getElementById("landunit").value;
  setup.soil = document.getElementById("soiltype").value;
  setup.crop = document.getElementById("crop").value;
  setup.flow = flow;
  setup.saved = true;
  localStorage.setItem("setup", JSON.stringify(setup));
  fillSetupForm();
  showSetupResult();
  addLog("info", "Field setup saved: " + setup.size + " " + setup.unit + ", " + setup.soil + " soil, " + setup.crop + " · " + niceLitres(getWaterNeeded()) + " per turn", "ଜମି ତଥ୍ୟ ସେଭ୍: " + setup.size + " " + setup.unit + " · ପ୍ରତି ଥର " + niceLitres(getWaterNeeded()));
}

function getSoilPercent() {
  let percent = Math.round((dryValue - soilRaw) / (dryValue - wetValue) * 100);
  if (percent < 0) percent = 0;
  if (percent > 100) percent = 100;
  return percent;
}

function setSoilPercent(p) {
  if (p < 0) p = 0;
  if (p > 100) p = 100;
  soilRaw = Math.round(dryValue - (p / 100) * (dryValue - wetValue));
}

function showSoil() {
  let percent = getSoilPercent();
  let tag = document.getElementById("soiltag");
  let fill = document.getElementById("soilfill");
  document.getElementById("soilpercent").innerHTML = percent + "%";
  document.getElementById("soilraw").innerHTML = soilRaw;
  fill.style.width = percent + "%";
  document.getElementById("soilval").innerHTML = percent + "%";
  if (document.activeElement != document.getElementById("soilslider")) {
    document.getElementById("soilslider").value = percent;
  }

  if (percent < getDryLimit()) {
    tag.innerHTML = words[lang].dry;
    tag.style.background = "#ffe0cc";
    tag.style.color = "#bf360c";
    fill.style.background = "#ef6c00";
  } else if (percent < 75) {
    tag.innerHTML = words[lang].good;
    tag.style.background = "#dcf0de";
    tag.style.color = "#1b5e20";
    fill.style.background = "#43a047";
  } else {
    tag.innerHTML = words[lang].wet;
    tag.style.background = "#d6e9fb";
    tag.style.color = "#0d47a1";
    fill.style.background = "#1e88e5";
  }
}

function showMode() {
  if (mode == "auto") {
    document.getElementById("autobtn").className = "modebtn active";
    document.getElementById("manualbtn").className = "modebtn";
  } else {
    document.getElementById("autobtn").className = "modebtn";
    document.getElementById("manualbtn").className = "modebtn active";
  }
}

function setMode(m) {
  mode = m;
  localStorage.setItem("mode", mode);
  showMode();
  showPump();
  if (mode == "auto") {
    addLog("info", "Auto mode ON: motor will start by itself when soil is dry", "ଅଟୋ ମୋଡ୍: ମାଟି ଶୁଖିଲେ ମୋଟର ନିଜେ ଚାଲିବ");
    autoCheck();
  } else {
    addLog("info", "Manual mode ON: only the operator starts the motor", "ମାନୁଆଲ ମୋଡ୍: କେବଳ ଅପରେଟର ମୋଟର ଚାଲୁ କରିବେ");
  }
}

function showPump() {
  let light = document.getElementById("light");
  if (busy) {
    return;
  }
  if (pumpOn) {
    document.getElementById("pumpstatus").innerHTML = words[lang].on;
    document.getElementById("pumpstatus").style.color = "#2e7d4f";
    if (runBy == "auto") {
      document.getElementById("pumpdetail").innerHTML = words[lang].runningauto + " · " + words[lang].since + " " + startTime;
    } else {
      document.getElementById("pumpdetail").innerHTML = words[lang].running + " · " + words[lang].since + " " + startTime;
    }
    light.className = "light on";
    document.getElementById("startbtn").disabled = true;
    document.getElementById("stopbtn").disabled = false;
  } else {
    document.getElementById("pumpstatus").innerHTML = words[lang].off;
    document.getElementById("pumpstatus").style.color = "#1f2d24";
    if (mode == "auto") {
      document.getElementById("pumpdetail").innerHTML = words[lang].waitauto;
    } else {
      document.getElementById("pumpdetail").innerHTML = words[lang].stopped;
    }
    light.className = "light";
    document.getElementById("startbtn").disabled = false;
    document.getElementById("stopbtn").disabled = true;
  }
  showFlow();
}

function showFlow() {
  document.getElementById("flowhz").innerHTML = Math.round(flowHz) + " Hz";
  document.getElementById("pulses").innerHTML = Math.round(totalPulses).toLocaleString("en-IN");
  document.getElementById("flow").innerHTML = flowRate.toFixed(2) + " L/min";
  document.getElementById("motorline").innerHTML = current.toFixed(2) + " A · " + voltage.toFixed(1) + " V";
  document.getElementById("runlitres").innerHTML = niceLitres(runLitres) + " / " + niceLitres(targetLitres);
  let p = 0;
  if (targetLitres > 0) {
    p = runLitres / targetLitres * 100;
  }
  if (p > 100) p = 100;
  document.getElementById("runfill").style.width = p + "%";
}

function showStats() {
  let h = Math.floor(runSeconds / 3600);
  let m = Math.floor((runSeconds % 3600) / 60);
  let s = Math.floor(runSeconds % 60);
  if (h < 10) h = "0" + h;
  if (m < 10) m = "0" + m;
  if (s < 10) s = "0" + s;
  document.getElementById("runtime").innerHTML = h + ":" + m + ":" + s;
  document.getElementById("water").innerHTML = niceLitres(waterUsed);
  document.getElementById("units").innerHTML = unitsUsed.toFixed(4) + " kWh";
}

function everySecond() {
  showClock();
  if (pumpOn) {
    let pulsesNow = flowHz * speed;
    let litresNow = pulsesNow / pulsesPerLitre;
    totalPulses = totalPulses + pulsesNow;
    runLitres = runLitres + litresNow;
    waterUsed = waterUsed + litresNow;
    runSeconds = runSeconds + speed;
    unitsUsed = unitsUsed + ((current * voltage) / 3600 / 1000) * speed;
    localStorage.setItem("runSeconds", runSeconds);
    localStorage.setItem("waterUsed", waterUsed);
    localStorage.setItem("unitsUsed", unitsUsed);
    localStorage.setItem("pulses", totalPulses);

    if (flowHz < 5) {
      noFlowSeconds = noFlowSeconds + 1;
      if (noFlowSeconds >= 10) {
        noFlowSeconds = 0;
        motorIssue("Dry run: motor ON but flow sensor shows no water for 10 s", "ଡ୍ରାଇ ରନ୍: ୧୦ ସେକେଣ୍ଡ ଧରି ପ୍ରବାହ ସେନ୍ସରରେ ପାଣି ନାହିଁ");
      }
    } else {
      noFlowSeconds = 0;
    }

    if (runLitres >= targetLitres && targetLitres > 0) {
      let given = niceLitres(runLitres);
      turnOff("Target water given (" + given + "), motor stopped", "ଦରକାରୀ ପାଣି ଦିଆଗଲା (" + given + "), ମୋଟର ବନ୍ଦ");
    }
    showFlow();
  }
  showStats();
}

function waitCountdown(text, seconds) {
  let count = seconds;
  let box = document.getElementById("waiting");
  box.innerHTML = text + count + "s";
  let timer = setInterval(function () {
    count = count - 1;
    if (count <= 0) {
      clearInterval(timer);
      box.innerHTML = "";
    } else {
      box.innerHTML = text + count + "s";
    }
  }, 1000);
}

function sendCommand(cmd) {
  if (firebaseUrl == "") {
    return;
  }
  fetch(firebaseUrl + "/site_01/commands/pump.json", {
    method: "PUT",
    body: JSON.stringify(cmd)
  }).catch(function () {
    addLog("issue", "Could not send command to the pump", "ପମ୍ପକୁ ନିର୍ଦ୍ଦେଶ ପଠାଯାଇପାରିଲା ନାହିଁ");
  });
}

function turnOn(by) {
  if (pumpOn || busy) {
    return;
  }
  busy = true;
  runBy = by;
  document.getElementById("startbtn").disabled = true;
  document.getElementById("stopbtn").disabled = true;
  document.getElementById("light").className = "light busy";
  document.getElementById("pumpstatus").innerHTML = "...";
  waitCountdown(words[lang].starting, 4);
  sendCommand("ON");

  setTimeout(function () {
    busy = false;
    runLitres = 0;
    targetLitres = getWaterNeeded();
    noFlowSeconds = 0;
    if (firebaseUrl == "") {
      pumpOn = true;
      current = 1.1 + Math.random() * 0.2;
      voltage = 4.9 + Math.random() * 0.2;
      flowRate = Number(setup.flow) * (0.95 + Math.random() * 0.1);
      flowHz = flowRate * 98;
    } else {
      readFirebase();
    }
    startTime = getFullTime();
    showPump();
    let target = niceLitres(targetLitres);
    if (by == "auto") {
      addLog("pump", "Auto start: soil dry (" + getSoilPercent() + "%) · giving " + target + " to the field", "ଅଟୋ ଚାଲୁ: ମାଟି ଶୁଖିଲା (" + getSoilPercent() + "%) · ଜମିକୁ " + target + " ଦିଆଯିବ");
    } else {
      addLog("pump", "Motor started by operator · target " + target + " · " + flowRate.toFixed(2) + " L/min", "ଅପରେଟର ମୋଟର ଚାଲୁ କଲେ · ଲକ୍ଷ୍ୟ " + target);
    }
  }, 4000);
}

function turnOff(textEn, textOr) {
  if (!pumpOn || busy) {
    return;
  }
  busy = true;
  document.getElementById("startbtn").disabled = true;
  document.getElementById("stopbtn").disabled = true;
  document.getElementById("light").className = "light busy";
  document.getElementById("pumpstatus").innerHTML = "...";
  waitCountdown(words[lang].stopping, 3);
  sendCommand("OFF");
  pumpOn = false;
  current = 0;
  flowRate = 0;
  flowHz = 0;

  setTimeout(function () {
    busy = false;
    runBy = "";
    if (firebaseUrl != "") {
      readFirebase();
    }
    showPump();
    addLog("pump", textEn + " · this run " + niceLitres(runLitres), textOr + " · ଏହି ଥର " + niceLitres(runLitres));
  }, 3000);
}

function startPump() {
  if (pumpOn || busy) {
    return;
  }
  if (rainChance >= 60) {
    if (!confirm("Rain chance is " + rainChance + "%. Start motor anyway?")) {
      return;
    }
  }
  turnOn("operator");
}

function stopPump() {
  turnOff("Motor stopped by operator", "ଅପରେଟର ମୋଟର ବନ୍ଦ କଲେ");
}

function motorIssue(textEn, textOr) {
  sendCommand("OFF");
  demoNoWater = false;
  pumpOn = false;
  runBy = "";
  current = 0;
  flowRate = 0;
  flowHz = 0;
  showPump();
  document.getElementById("light").className = "light fault";
  document.getElementById("pumpstatus").innerHTML = words[lang].fault;
  document.getElementById("pumpstatus").style.color = "#d32f2f";
  addLog("issue", textEn + " · motor stopped", textOr + " · ମୋଟର ବନ୍ଦ କରାଗଲା");
  setTimeout(function () {
    showPump();
  }, 6000);
}

function autoCheck() {
  if (mode != "auto" || busy) {
    return;
  }
  let p = getSoilPercent();
  if (!pumpOn && p < getDryLimit()) {
    if (rainChance >= 60) {
      if (rainSkipped == false) {
        rainSkipped = true;
        addLog("info", "Soil is dry but rain chance is " + rainChance + "%, auto start skipped", "ମାଟି ଶୁଖିଲା କିନ୍ତୁ ବର୍ଷା ସମ୍ଭାବନା " + rainChance + "%, ଅଟୋ ଚାଲୁ ବାଦ");
      }
    } else {
      turnOn("auto");
    }
  }
  if (pumpOn && p >= 90) {
    turnOff("Soil is fully wet (" + p + "%), motor stopped", "ମାଟି ପୂରା ଓଦା (" + p + "%), ମୋଟର ବନ୍ଦ");
  }
  if (rainChance < 60) {
    rainSkipped = false;
  }
}

function demoData() {
  if (pumpOn) {
    current = 1.1 + Math.random() * 0.2;
    voltage = 4.9 + Math.random() * 0.2;
    flowRate = Number(setup.flow) * (0.95 + Math.random() * 0.1);
    flowHz = flowRate * 98;
    if (demoNoWater) {
      flowRate = 0;
      flowHz = 0;
    }

    let litres5 = (flowRate / 60) * 5 * speed;
    let gain = 0;
    if (targetLitres > 0) {
      gain = litres5 / targetLitres * 50;
    }
    setSoilPercent(getSoilPercent() + gain);

    if (Math.random() < 0.01 && demoNoWater == false) {
      demoNoWater = true;
      flowRate = 0;
      flowHz = 0;
      addLog("issue", "Flow sensor reads 0 Hz while motor is ON, checking...", "ମୋଟର ଚାଲୁ କିନ୍ତୁ ପ୍ରବାହ 0 Hz, ଯାଞ୍ଚ ହେଉଛି...");
    } else if (Math.random() < 0.005) {
      voltage = 3.9;
      motorIssue("Low voltage (3.9 V) detected", "କମ୍ ଭୋଲ୍ଟେଜ (3.9 V) ଧରାପଡିଲା");
    }
  } else {
    let dryNow = (0.1 + Math.random() * 0.15) * speed;
    soilRaw = soilRaw + Math.round(dryNow / 100 * (dryValue - wetValue));
    if (soilRaw > 3150) {
      soilRaw = 3150;
    }
    voltage = 4.9 + Math.random() * 0.2;
  }

  if (getSoilPercent() < getDryLimit() && soilWasDry == false) {
    soilWasDry = true;
    addLog("info", "Soil is dry (" + getSoilPercent() + "%), field needs water", "ମାଟି ଶୁଖିଲା (" + getSoilPercent() + "%), ଜମିକୁ ପାଣି ଦରକାର");
  }
  if (getSoilPercent() >= getDryLimit() + 5) {
    soilWasDry = false;
  }
}

let lastFault = "";

function readFirebase() {
  fetch(firebaseUrl + "/site_01.json")
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      document.getElementById("online").innerHTML = "● Online";
      document.getElementById("online").style.color = "#69f0ae";
      if (data == null) {
        return;
      }
      if (data.soil != undefined) soilRaw = Number(data.soil);
      if (data.current != undefined) current = Number(data.current);
      if (data.voltage != undefined) voltage = Number(data.voltage);
      if (data.flowHz != undefined) {
        flowHz = Number(data.flowHz);
        flowRate = flowHz / 98;
      }
      if (data.pulses != undefined) totalPulses = Number(data.pulses);

      let wasOn = pumpOn;
      pumpOn = data.pump == "ON";
      if (pumpOn && !wasOn && startTime == "-") {
        startTime = getFullTime();
      }

      if (data.fault != undefined && data.fault != "" && data.fault != lastFault) {
        lastFault = data.fault;
        motorIssue(data.fault, data.fault);
      }
      showPump();
      showSoil();
    })
    .catch(function () {
      document.getElementById("online").innerHTML = "● Offline";
      document.getElementById("online").style.color = "#ff8a80";
    });
}

function showPlace() {
  document.getElementById("sitename").innerHTML = words[lang].pumpname + " · " + placeName;
}

function getPlaceName() {
  let url = "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=" + latitude + "&longitude=" + longitude + "&localityLanguage=en";
  fetch(url)
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      if (data.city != "" && data.city != undefined) {
        placeName = data.city;
      } else if (data.locality != "" && data.locality != undefined) {
        placeName = data.locality;
      } else {
        placeName = latitude.toFixed(2) + ", " + longitude.toFixed(2);
      }
      localStorage.setItem("place", placeName);
      showPlace();
    })
    .catch(function () {
      placeName = latitude.toFixed(2) + ", " + longitude.toFixed(2);
      showPlace();
    });
}

function askLocation() {
  if (!navigator.geolocation) {
    addLog("info", "This browser can't share location, using " + placeName, "ଏହି ବ୍ରାଉଜର ସ୍ଥାନ ଦେଇପାରୁନାହିଁ, " + placeName + " ବ୍ୟବହାର ହେଉଛି");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    function (pos) {
      latitude = pos.coords.latitude;
      longitude = pos.coords.longitude;
      localStorage.setItem("lat", latitude);
      localStorage.setItem("lon", longitude);
      getPlaceName();
      showRainNote();
      if (rainTest == false) {
        getRain();
      }
      addLog("info", "Location set to " + latitude.toFixed(3) + ", " + longitude.toFixed(3) + " · rain forecast updated", "ସ୍ଥାନ " + latitude.toFixed(3) + ", " + longitude.toFixed(3) + " · ବର୍ଷା ପୂର୍ବାନୁମାନ ଅପଡେଟ");
    },
    function () {
      addLog("info", "Location not allowed, using " + placeName + " for rain forecast", "ସ୍ଥାନ ଅନୁମତି ମିଳିଲା ନାହିଁ, " + placeName + " ବ୍ୟବହାର ହେଉଛି");
    }
  );
}

function getRain() {
  if (rainTest) {
    return;
  }
  let url = "https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" + longitude + "&hourly=precipitation_probability&forecast_days=2&timezone=auto";
  fetch(url)
    .then(function (res) {
      return res.json();
    })
    .then(function (data) {
      let list = data.hourly.precipitation_probability;
      let hourNow = new Date().getHours();
      let max = 0;
      for (let i = hourNow; i < hourNow + 24 && i < list.length; i++) {
        if (list[i] > max) {
          max = list[i];
        }
      }
      rainChance = max;
      showRain();
    })
    .catch(function () {
      document.getElementById("rain").innerHTML = "N/A";
    });
}

function showRain() {
  document.getElementById("rain").innerHTML = rainChance + "%";
  if (rainChance >= 60) {
    document.getElementById("rain").style.color = "#1e88e5";
  } else {
    document.getElementById("rain").style.color = "#1f4d33";
  }
  showRainNote();
}

function showRainNote() {
  if (rainTest) {
    document.getElementById("rainnote").innerHTML = words[lang].testnote;
    document.getElementById("rainval").innerHTML = rainChance + "%";
  } else {
    document.getElementById("rainnote").innerHTML = words[lang].apinote + " · " + latitude.toFixed(2) + ", " + longitude.toFixed(2);
    document.getElementById("rainval").innerHTML = "API";
  }
}

function setSoil() {
  let p = Number(document.getElementById("soilslider").value);
  setSoilPercent(p);
  showSoil();
}

function setSpeed() {
  speed = Number(document.getElementById("speed").value);
}

function setRain() {
  rainTest = true;
  rainChance = Number(document.getElementById("rainslider").value);
  showRain();
}

function useApiRain() {
  rainTest = false;
  document.getElementById("rainslider").value = 0;
  showRainNote();
  getRain();
}

let myChart = null;
let chartLabels = [];
let pumpData = [];
let soilData = [];

function makeFakeHistory() {
  let now = new Date();
  let raw = 2500;
  for (let i = 40; i > 0; i--) {
    let t = new Date(now.getTime() - i * 3 * 60 * 1000);
    let h = t.getHours();
    let m = t.getMinutes();
    if (h < 10) h = "0" + h;
    if (m < 10) m = "0" + m;
    let on = 0;
    if ((i <= 32 && i >= 24) || (i <= 12 && i >= 8)) {
      on = 1;
    }
    if (on == 1) {
      raw = raw - 110;
    } else {
      raw = raw + 35;
    }
    if (raw < 1600) raw = 1600;
    if (raw > 3100) raw = 3100;
    chartLabels.push(h + ":" + m);
    pumpData.push(on);
    soilData.push(Math.round((dryValue - raw) / (dryValue - wetValue) * 100));
  }
  soilRaw = raw;
}

function makeChart() {
  let ctx = document.getElementById("pumpchart");
  myChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: chartLabels,
      datasets: [
        {
          label: words[lang].pumpline,
          data: pumpData,
          borderColor: "#2e7d4f",
          backgroundColor: "rgba(67, 160, 71, 0.25)",
          stepped: true,
          fill: true,
          pointRadius: 0,
          borderWidth: 2,
          yAxisID: "y"
        },
        {
          label: words[lang].soilline,
          data: soilData,
          borderColor: "#1e88e5",
          backgroundColor: "#1e88e5",
          tension: 0.3,
          pointRadius: 0,
          borderWidth: 2,
          yAxisID: "y1"
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      interaction: {
        mode: "index",
        intersect: false
      },
      plugins: {
        legend: {
          position: "bottom"
        }
      },
      scales: {
        y: {
          min: 0,
          max: 1.2,
          ticks: {
            stepSize: 1,
            callback: function (value) {
              if (value == 1) return words[lang].on;
              if (value == 0) return words[lang].off;
              return "";
            }
          }
        },
        y1: {
          position: "right",
          min: 0,
          max: 100,
          grid: {
            drawOnChartArea: false
          },
          ticks: {
            callback: function (value) {
              return value + "%";
            }
          }
        },
        x: {
          ticks: {
            maxTicksLimit: 10
          }
        }
      }
    }
  });
}

function updateChart() {
  chartLabels.push(getTime());
  if (pumpOn) {
    pumpData.push(1);
  } else {
    pumpData.push(0);
  }
  soilData.push(getSoilPercent());
  if (chartLabels.length > 60) {
    chartLabels.shift();
    pumpData.shift();
    soilData.shift();
  }
  myChart.update();
}

function every5Seconds() {
  if (firebaseUrl == "") {
    demoData();
  } else {
    readFirebase();
  }
  autoCheck();
  showPump();
  showSoil();
  updateChart();
}

function firstLogs() {
  if (logs.length > 0) {
    return;
  }
  logs.push({ type: "pump", en: "Target water given (182 L), motor stopped · this run 182 L", or: "ଦରକାରୀ ପାଣି ଦିଆଗଲା (182 L), ମୋଟର ବନ୍ଦ", time: "Today 07:24:10" });
  logs.push({ type: "issue", en: "Low voltage (3.8 V) for 2 minutes · motor paused", or: "୨ ମିନିଟ ପାଇଁ କମ୍ ଭୋଲ୍ଟେଜ (3.8 V) · ମୋଟର ଅଟକାଗଲା", time: "Today 06:51:42" });
  logs.push({ type: "pump", en: "Auto start: soil dry (31%) · giving 182 L to the field", or: "ଅଟୋ ଚାଲୁ: ମାଟି ଶୁଖିଲା (31%) · ଜମିକୁ 182 L ଦିଆଯିବ", time: "Today 06:00:03" });
  logs.push({ type: "info", en: "Soil is dry but rain chance is 72%, auto start skipped", or: "ମାଟି ଶୁଖିଲା କିନ୍ତୁ ବର୍ଷା ସମ୍ଭାବନା 72%, ଅଟୋ ଚାଲୁ ବାଦ", time: "Yesterday 17:30:00" });
  logs.push({ type: "issue", en: "Dry run: motor ON but flow sensor shows no water for 10 s · motor stopped", or: "ଡ୍ରାଇ ରନ୍: ୧୦ ସେକେଣ୍ଡ ଧରି ପାଣି ନାହିଁ · ମୋଟର ବନ୍ଦ", time: "Yesterday 11:12:37" });
  localStorage.setItem("logs", JSON.stringify(logs));
}

if (firebaseUrl == "") {
  makeFakeHistory();
  firstLogs();
} else {
  readFirebase();
}

fillSetupForm();
showMode();
makeChart();
showLang();
showStats();
showClock();
getRain();

if (localStorage.getItem("lat") == null) {
  askLocation();
}

setInterval(everySecond, 1000);
setInterval(every5Seconds, 5000);
setInterval(getRain, 30 * 60 * 1000);
