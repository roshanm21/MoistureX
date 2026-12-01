<div align="center">

<img src="docs/images/logo.png" alt="MoistureX" width="420">

### Intelligent pump scheduling and water audit for Odisha's lift irrigation schemes

<p>
  <img src="https://img.shields.io/badge/SOA%20TechExpress-2026-2e7d4f?style=for-the-badge" alt="SOA TechExpress 2026">
  <img src="https://img.shields.io/badge/Problem-TX--AGR--03-1e88e5?style=for-the-badge" alt="TX-AGR-03">
  <img src="https://img.shields.io/badge/Domain-Agriculture-8bc34a?style=for-the-badge" alt="Agriculture">
</p>

<p>
  <img src="https://img.shields.io/badge/ESP32-E7352C?style=flat-square&logo=espressif&logoColor=white" alt="ESP32">
  <img src="https://img.shields.io/badge/MicroPython-2B2728?style=flat-square&logo=micropython&logoColor=white" alt="MicroPython">
  <img src="https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black" alt="Firebase">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Chart.js-FF6384?style=flat-square&logo=chartdotjs&logoColor=white" alt="Chart.js">
  <img src="https://img.shields.io/badge/Twilio-F22F46?style=flat-square&logo=twilio&logoColor=white" alt="Twilio">
  <img src="https://img.shields.io/badge/Open--Meteo-API-0ea5e9?style=flat-square" alt="Open-Meteo">
  <img src="https://img.shields.io/badge/Language-English%20%7C%20Odia-6d4c41?style=flat-square" alt="English and Odia">
</p>

<p>
  <a href="https://roshx.me/MoistureX/"><img src="https://img.shields.io/badge/Live%20Demo-roshx.me%2FMoistureX-2e7d4f?style=for-the-badge" alt="Live demo"></a>
  <a href="https://github.com/roshanm21/MoistureX"><img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub repository"></a>
</p>

<p>
  <b>🌐 Live website: <a href="https://roshx.me/MoistureX/">roshx.me/MoistureX</a></b>
</p>

<p>
  <a href="#-overview">Overview</a> •
  <a href="#-features">Features</a> •
  <a href="#-screenshots">Screenshots</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-hardware">Hardware</a> •
  <a href="#-getting-started">Getting started</a> •
  <a href="#-team">Team</a>
</p>

<img src="docs/images/dashboard.jpg" alt="MoistureX dashboard" width="900">

</div>

---

## 📑 Table of contents

- [Overview](#-overview)
- [The problem](#-the-problem)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Architecture](#-architecture)
- [How MoistureX decides](#-how-moisturex-decides)
- [Hardware](#-hardware)
- [Wiring](#-wiring)
- [Works without Wi-Fi](#-works-without-wi-fi)
- [Tech stack](#-tech-stack)
- [Getting started](#-getting-started)
- [Firebase data format](#-firebase-data-format)
- [Call menu for farmers](#-call-menu-for-farmers)
- [Project structure](#-project-structure)
- [Roadmap](#-roadmap)
- [Team](#-team)
- [References](#-references)

---

## 🌱 Overview

**MoistureX** is a low-cost IoT copilot for a village lift irrigation point. It answers the four questions an operator faces every day:

| Question | How MoistureX answers it |
| :-- | :-- |
| **Which field needs water?** | Capacitive soil sensor (upland) and float switches in an AWD pipe (paddy) |
| **When should the pump run?** | Only when soil is dry **and** no rain is forecast for the next 24 hours |
| **For how long?** | Litres needed from land size, soil type and crop, counted live by a flow sensor |
| **Was the usage reasonable?** | Water and electricity audit per run, with each farmer's share of the bill |

Farmers can use it from the web dashboard, by SMS, or simply by **calling a number and pressing 1 2 3** in Odia. No smartphone or reading needed.

> **🌐 Try it now:** [roshx.me/MoistureX](https://roshx.me/MoistureX/) · login `operator` / `jal123` or tap **Try Demo without Login**

---

## 🚨 The problem

Odisha's Lift Irrigation Corporation (OLIC) has built about **1.71 lakh projects** covering **15.96 lakh hectares**, and most points are handed over to farmers' Pani Panchayats to run. Yet:

- 🕒 **Fixed schedules:** pumps run by habit, not by what the field needs.
- 👀 **No visibility:** operators cannot see soil moisture, crop stage or weather.
- 💧 **Water and power wasted:** pumping happens before rain or when soil is already wet.
- ⚡ **Pump failures:** in Angul district alone, 205 of 897 LI points were reported defunct, and engineers say most points go defunct because of electrical problems.
- 📒 **No audit:** nobody knows how much water or electricity each farmer used.

---

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 🤖 Auto mode
Motor starts by itself when soil drops below the dry limit for that soil type, and stops when the flow sensor says the target litres are given.

### 🌧️ Rain skip
Rain forecast for the pump's own GPS location from the **Open-Meteo API**. If rain chance is 60% or more, watering is skipped and logged.

### 🌾 Paddy mode (AWD)
Two float switches in a perforated pipe keep water between **−15 cm and +5 cm**. Alternate wetting and drying can cut water use by up to 30%.

### 📐 Field setup board
Farmer enters land size (acre, decimal, hectare or m²), soil type and crop. MoistureX calculates litres per turn and run time.

</td>
<td width="50%" valign="top">

### 🚰 Flow sensor readings
YF-S401 pulses are shown live: Hz, total pulses, L/min, **litres filled** and **litres left to fill**.

### 🛡️ Dry run protection
If the motor is ON but the flow sensor reads no water for 10 s, the pump is stopped and an alert is raised. Low voltage is caught by the current sensor.

### 📊 Water and power audit
Runtime, litres and kWh for the day, priced at the Odisha farm tariff of Rs 1.50 per unit.

### 📞 Call and press 1 2 3
An Odia voice menu (Twilio) lets farmers check status, see their turn, and start or stop the pump from any basic phone.

### 📴 Works without Wi-Fi
Designed so all watering and safety decisions run on the ESP32. Data is sent by SIM or LoRa when there is no Wi-Fi, and logs are kept until the network returns.

</td>
</tr>
</table>

**Also:** English / ଓଡ଼ିଆ toggle on every page · activity log with Pump / Issues filters · test panel for live demos (soil, time speed, rain) · works on phones.

---

## 📸 Screenshots

<table>
<tr>
<td align="center"><b>Landing page</b><br><img src="docs/images/landing.jpg" alt="Landing page" width="420"></td>
<td align="center"><b>Login</b><br><img src="docs/images/login.jpg" alt="Login page" width="420"></td>
</tr>
<tr>
<td align="center"><b>Dashboard in Odia</b><br><img src="docs/images/dashboard-odia.jpg" alt="Dashboard in Odia" width="420"></td>
<td align="center"><b>Mobile view</b><br><img src="docs/images/mobile.png" alt="Mobile view" width="200"></td>
</tr>
</table>

---

## 🏗️ Architecture

```mermaid
flowchart LR
    subgraph Field["🌾 Field"]
        S1[Capacitive soil sensor]
        S2[Float switches<br/>paddy AWD pipe]
    end
    subgraph Pump["⚙️ Pump house"]
        E[ESP32<br/>MicroPython firmware]
        C[ACS712<br/>current sensor]
        F[YF-S401<br/>flow sensor]
        R[Relay + pump]
    end
    subgraph Cloud["☁️ Cloud"]
        DB[(Firebase<br/>Realtime DB)]
        W[Open-Meteo<br/>rain forecast]
        T[Twilio<br/>voice + SMS]
    end
    subgraph People["👥 People"]
        D[Web dashboard<br/>English / Odia]
        P[Farmers<br/>call 1 2 3 · SMS]
    end

    S1 --> E
    S2 --> E
    C --> E
    F --> E
    E --> R
    E <--> DB
    W --> D
    DB <--> D
    DB <--> T
    T <--> P
```

---

## 🧮 How MoistureX decides

```text
area (m²)        = acres × 4,046.86   |  decimals × 40.47   |  hectares × 10,000
depth (mm)       = sandy 25 · loamy 45 · clay 55 · paddy 50
water per turn   = area × depth ÷ 0.7          (0.7 = field channel efficiency)
run time (min)   = water per turn ÷ pump flow (L/min)

auto start       : soil % < dry limit  AND  rain chance (24 h) < 60 %
dry limit        : sandy 40 % · loamy 35 % · clay 30 % · paddy 60 %
auto stop        : litres filled ≥ water per turn   OR   soil ≥ 90 %
dry run          : motor ON and flow < 5 Hz for 10 s  →  stop + alert

flow (L/min)     = sensor Hz ÷ 98                (YF-S401)
litres           = pulses ÷ 5,880
soil %           = (3200 − raw) ÷ (3200 − 1400) × 100
```

**Example:** 1 acre of loamy soil needs about 4,047 × 45 ÷ 0.7 ≈ **2,60,000 litres** per turn.

---

## 🔌 Hardware

| # | Component | Purpose | Approx. cost |
| :-: | :-- | :-- | --: |
| 1 | ESP32 DevKit V1 (WROOM-32, 38-pin) | Main controller with Wi-Fi | ₹400 |
| 2 | Capacitive soil moisture sensor v1.2 | Soil wetness for upland crops | ₹100 |
| 3 | ACS712 5A current sensor | Motor current, dry run and energy use | ₹120 |
| 4 | YF-S401 water flow sensor | Litres actually delivered | ₹250 |
| 5 | Float switches ×2 + 30 cm PVC pipe | Paddy water level (AWD) | ₹150 |
| 6 | 5V 1-channel relay (SRD-05VDC-SL-C) | Switches the pump | ₹80 |
| 7 | Mini DC submersible pump + pipe | Demo lift pump | ₹130 |
| 8 | 5V 1A+ power supply | Relay, sensors and pump | ₹150 |
| 9 | Resistors (10kΩ, 20kΩ), 1N4007, breadboard, wires | Dividers, protection, wiring | ₹220 |
| | | **Total** | **≈ ₹1,700** |

---

## 🧵 Wiring

<div align="center">
<img src="docs/images/wiring.png" alt="MoistureX wiring diagram" width="900">
</div>

| Signal | From | ESP32 pin | Note |
| :-- | :-- | :-: | :-- |
| Soil moisture | Sensor AOUT | `GPIO34` | ADC1, input only |
| Motor current | ACS712 OUT | `GPIO35` | Through 10kΩ / 20kΩ divider |
| Float HIGH (+5 cm) | Float switch | `GPIO25` | Other wire to GND, `INPUT_PULLUP` |
| Float LOW (−15 cm) | Float switch | `GPIO26` | Other wire to GND, `INPUT_PULLUP` |
| Water flow | YF-S401 OUT | `GPIO18` | Through 10kΩ / 20kΩ divider, interrupt |
| Pump control | Relay IN | `GPIO23` | Relay is usually active LOW |
| Soil sensor power | VCC | `3V3` | |

> [!IMPORTANT]
> Power the ESP32 from USB and the relay, ACS712, flow sensor and pump from a separate 5V supply. **Join all grounds.** Put a 1N4007 diode across the pump (stripe to +).

---

## 📴 Works without Wi-Fi

Farm pump points usually have no Wi-Fi, so MoistureX is designed **offline first**:

1. **The ESP32 decides by itself.** Auto start, stopping at the target litres, paddy float control and dry-run protection run on the device. The internet is only used to report data.
2. **Nothing is lost offline.** Events are saved to the ESP32's flash and uploaded when the network comes back.
3. **Last known forecast.** The rain forecast is refreshed when online and the last value is kept when offline.

| Connection | How data travels | Best for |
| :-- | :-- | :-- |
| 📶 **SIM module (SIM800L 2G / 4G module)** | Mobile data to Firebase, plus SMS and missed calls straight to the pump | One pump point (recommended) |
| 📡 **LoRa (SX1278)** | Radio from many pumps to one gateway with internet at the panchayat office | A whole village |
| 📱 **Phone hotspot** | Operator's phone shares internet | Hackathon demo |

> [!TIP]
> A SIM800L only works on 2G, so use an Airtel or Vi SIM. Readings are a few KB a day, so any small data pack is enough.

---

## 🧰 Tech stack

<p align="center">
  <a href="https://skillicons.dev"><img src="https://skillicons.dev/icons?i=python,firebase,html,css,js,git,github,vscode,netlify&theme=light" alt="Tech stack icons"></a>
</p>

| Layer | Technology |
| :-- | :-- |
| Microcontroller | ESP32 DevKit V1 (WROOM-32) |
| Firmware | **MicroPython** (in progress) |
| Database | Firebase Realtime Database (REST API) |
| Website | HTML · CSS · JavaScript · Chart.js · Google Fonts (Poppins) |
| Weather | Open-Meteo forecast API (free, no key) |
| Location | Browser Geolocation API · BigDataCloud reverse geocoding |
| Calls and SMS | Twilio Programmable Voice and SMS |
| Offline link | SIM800L / 4G module or LoRa SX1278 (production) |

### 🧩 Frameworks, libraries and tools

| Where | Name | What we use it for |
| :-- | :-- | :-- |
| ESP32 | [MicroPython](https://micropython.org/download/ESP32_GENERIC/) | Firmware language on the board |
| ESP32 | `machine` (`Pin`, `ADC`) | Relay, float switches, soil and current readings, flow pulse interrupt |
| ESP32 | `network` | Wi-Fi connection |
| ESP32 | `urequests` | HTTPS calls to Firebase and Open-Meteo |
| ESP32 | `ujson` | Building JSON for Firebase |
| ESP32 | `ntptime`, `time` | Correct clock for the rain forecast, timers |
| ESP32 | File system | Offline log storage |
| Website | [Chart.js](https://www.chartjs.org/) | Pump ON/OFF and soil moisture graph |
| Website | [Google Fonts: Poppins](https://fonts.google.com/specimen/Poppins) | Font |
| Website | Geolocation API, `localStorage`, `fetch` | Location, saving settings and logs, API calls |
| API | [Firebase Realtime Database](https://firebase.google.com/docs/database/rest/start) | Live data and pump commands |
| API | [Open-Meteo](https://open-meteo.com/) | 24-hour rain chance |
| API | [BigDataCloud](https://www.bigdatacloud.com/free-api/free-reverse-geocode-to-city-api) | Town name from GPS |
| API | [Twilio](https://www.twilio.com/docs/voice) | Odia call menu and SMS |
| Tool | [Thonny](https://thonny.org/) | Flashing MicroPython and uploading files |
| Tool | [esptool](https://docs.espressif.com/projects/esptool/) / [mpremote](https://docs.micropython.org/en/latest/reference/mpremote.html) | Command-line flashing and file copy |
| Tool | [VS Code](https://code.visualstudio.com/) + Live Server | Editing and running the website |
| Tool | [Netlify](https://www.netlify.com/) | Free https hosting for the demo |
| Tool | Git + GitHub | Version control |

---

## 🚀 Getting started

### 1. Open the live website

👉 **[https://roshx.me/MoistureX/](https://roshx.me/MoistureX/)**

The flow is **Home page → Login → Demo dashboard**:

1. The home page opens first and explains the project.
2. Tap **Login** (top right) or **See Live Demo**.
3. Log in with `operator` / `jal123`, or tap **Try Demo without Login**.
4. The dashboard opens in **Demo mode** with simulated sensors.

### 2. Run the website locally

```bash
git clone https://github.com/roshanm21/MoistureX.git
cd MoistureX/website
```

Open `index.html` with the **VS Code Live Server** extension, or drag the `website` folder onto [Netlify Drop](https://app.netlify.com/drop).

> [!NOTE]
> Browsers only share location on `https` or `localhost`. Double-clicking the HTML file may block the location prompt.

With no Firebase URL set, the dashboard runs in **Demo mode** with simulated sensors.

### 3. Connect Firebase

1. Create a project in the [Firebase console](https://console.firebase.google.com/) and add a **Realtime Database**.
2. Put its URL on line 5 of `website/script.js`:

```js
var firebaseUrl = "https://your-project-default-rtdb.firebaseio.com";
```

Once Firebase is connected, the **ESP32 makes all watering decisions** and the dashboard switches to monitoring, with the Start / Stop buttons sending commands to the device.

### 4. Flash the ESP32 with MicroPython

1. Install [Thonny](https://thonny.org/).
2. **Tools → Options → Interpreter →** choose *MicroPython (ESP32)*, select the board's port and click **Install or update MicroPython**.
3. Upload the firmware files to the board (**File → Save as → MicroPython device**). A file named `main.py` runs by itself on every power-up.

> [!NOTE]
> The MicroPython firmware is being written and will be added to the `firmware/` folder. Until then, the dashboard runs in Demo mode. 

---

## 🗄️ Firebase data format

The ESP32 writes readings to `site_01` and reads commands from `site_01/commands/pump`.

```json
{
  "site_01": {
    "rain": 18,
    "soil": 2650,
    "current": 1.18,
    "voltage": 5.0,
    "flowHz": 118,
    "pulses": 10482,
    "pump": "ON",
    "fault": "",
    "commands": { "pump": "ON" }
  }
}
```

| Key | Type | Meaning |
| :-- | :-- | :-- |
| `soil` | number | Raw capacitive reading (dry ≈ 3200, wet ≈ 1400) |
| `current` | number | Motor current in amps |
| `voltage` | number | Supply voltage |
| `flowHz` | number | YF-S401 pulse frequency |
| `pulses` | number | Total pulses counted today |
| `pump` | `"ON"` / `"OFF"` | Real relay state |
| `fault` | string | Any problem text, for example `"Dry run: no water flow"` |
| `rain` | number | Rain chance in the next 24 hours, as seen by the device |
| `logs` | list | Events pushed by the ESP32, including ones saved while offline (planned) |
| `commands/pump` | `"ON"` / `"OFF"` | Written by the dashboard or call menu |

---

## 📞 Call menu for farmers

| Key | Action |
| :-: | :-- |
| **1** | My field status (dry / wet / water level) |
| **2** | My next water turn (details by SMS) |
| **3** | Start the pump (only during the farmer's turn) |
| **4** | Stop the pump |
| **5** | Water used this month and bill share (by SMS) |
| **9** | Talk to the operator |
| **0** | Repeat the menu |

Only registered phone numbers are accepted, and every call is logged for the Pani Panchayat.

---

## 📁 Project structure

```text
MoistureX/
├── README.md
├── docs/
│   └── images/              # logo, screenshots, wiring diagram
├── firmware/                # ESP32 MicroPython code (coming soon)
└── website/
    ├── index.html           # home page (start here)
    ├── login.html           # login page
    ├── dashboard.html       # full-screen live dashboard
    ├── script.js            # dashboard logic, auto mode, charts
    ├── login.js
    ├── home.js
    ├── style.css            # shared and dashboard styles
    ├── home.css             # landing page styles
    ├── logo-icon.svg
    └── logo-full.svg
```

---

## 🗺️ Roadmap

- [x] Web dashboard with auto mode, flow readings and activity log
- [x] Field setup board (land size, soil, crop → litres per turn)
- [x] Rain forecast by GPS location
- [x] English and Odia interface
- [ ] ESP32 MicroPython firmware with offline auto mode and Firebase sync
- [ ] Test on the real hardware and calibrate sensors
- [ ] Twilio call menu and Odia voice prompts
- [ ] Firebase Authentication instead of demo login
- [ ] Several fields per pump with a fair rotation queue
- [ ] SIM800L / 4G module and LoRa for points without Wi-Fi
- [ ] Solar-powered field unit

---

## 👥 Team

<div align="center">

**Team TerraByte** · ITER, Siksha 'O' Anusandhan University, Bhubaneswar

| Member | Role |
| :-- | :-- |
| **Roshan Mishra** ([@roshanm21](https://github.com/roshanm21)) | Team lead, ideator |
| **Sourav Pradhan** ([@souravpradhan057](https://github.com/souravpradhan057)) | Research and pitch |
| **Asmit Kumar Sathua** ([@asmitkumarsathua](https://github.com/asmitkumarsathua)) | Website and dashboard |
| **Sampat Pattanaik** ([@Sam79-dev](https://github.com/Sam79-dev)) | Firebase backend management |
| **Smarina Shree Dash**  ([@dashsmarina-a11y](https://github.com/dashsmarina-a11y)) | Hardware and firmware |

</div>

---

## 📚 References

- [OLIC Foundation Day: 1.71 lakh projects, 15.96 lakh ha](https://ommcomnews.com/odisha-news/olic-foundation-day-chief-secy-ahuja-praises-olics-efforts-in-revolutionizing-odishas-irrigation-landscape/)
- [No electricity for farmers in Angul: 205 of 897 LI points defunct](https://www.orissapost.com/no-electricity-for-farmers-in-angul)
- [Most LI points go defunct due to electrical problems](https://www.orissapost.com/?p=570372)
- [OERC retail supply tariff FY 2026-27](https://orierc.org/CuteSoft_Client/writereaddata/upload/DISCOMs_Tariff_Notification_FY_2026-27.PDF)
- [Alternate wetting and drying reduces water use by up to 30% (CGIAR)](https://cgspace.cgiar.org/rest/bitstreams/34363/retrieve)
- [MoistureX live website](https://roshx.me/MoistureX/)
- [Open-Meteo weather API](https://open-meteo.com/)
- [MicroPython documentation for ESP32](https://docs.micropython.org/en/latest/esp32/quickref.html)

<div align="center">
<br>
<img src="docs/images/icon.png" alt="MoistureX icon" width="56">
<br>
<sub>Built for <b>SOA TechExpress 2026</b> by Team TerraByte · <a href="https://roshx.me/MoistureX/">roshx.me/MoistureX</a></sub>
</div>
