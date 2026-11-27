# 🍱 SmartMess — Campus Mess & Digital Pass Portal

[![Render Status](https://img.shields.io/badge/Render-Live-brightgreen)](https://smartmess-uer4.onrender.com)
[![GitHub Branch](https://img.shields.io/badge/GitHub-anurag__dwivedi-blue)](https://github.com/anuragdwivedi321/FSD-CSE-15/tree/anurag_dwivedi/SmartMess)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A modern, high-performance, and fully responsive digital dining & hostel mess portal designed for college campuses. Built with zero runtime external dependencies using modern ES6+ JavaScript, CSS3 Design Tokens, and SVG-based offline QR generation.

---

## 🌐 Live Project Links
- **🚀 Live Website:** [https://smartmess-uer4.onrender.com](https://smartmess-uer4.onrender.com)
- **📂 GitHub Repository:** [https://github.com/anuragdwivedi321/FSD-CSE-15/tree/anurag_dwivedi/SmartMess](https://github.com/anuragdwivedi321/FSD-CSE-15/tree/anurag_dwivedi/SmartMess)
- **⚙️ Render Dashboard:** [https://dashboard.render.com/static/srv-dc4rq915efls73ag9mf0](https://dashboard.render.com/static/srv-dc4rq915efls73ag9mf0)

---

## ✨ Features

- **📱 Fully Responsive Across All Screens:**
  - **Mobile (< 768px):** 2-row header with swipeable horizontal navigation pill bar (Zomato/YouTube app style) and 2×2 metric KPI cards.
  - **Desktop / Laptop:** Full horizontal split-rail navigation with real-time occupancy and role toggle.
- **🎫 Digital Lunch Boarding Pass:**
  - Real-time expiring meal timer.
  - Custom Deterministic SVG QR code matrix (completely offline, zero third-party API dependencies).
  - Fullscreen QR modal for counter scanning, pass printing, and clipboard sharing.
  - Meal customizer with thali variations (Royal Thali, Special Diet, Executive Lunch), spice level, addons, and counters.
- **🥗 Weekly Menu & Live Search:**
  - Full schedule from Monday to Sunday with meal timings, calories, and macro breakdown.
  - **Veg Only** toggle filter and instant search bar.
  - Democratic **Sunday Special Dish Poll** with live vote counts and percentages.
- **📜 Passbook & History:**
  - 4 KPI metric cards (Lunches Taken, Rebates, Records, Avg Rating).
  - Status filters (`All`, `Active`, `Claimed`, `Skipped`, `Cancelled`).
  - Search by token ID or meal name.
  - Responsive horizontal touch-scroll table.
  - **Instant CSV Export** (`smartmess-passbook.csv`).
- **🏖️ Mess Leave & Rebate:**
  - Automated leave date selector.
  - Live **₹65/meal rebate calculation** based on skipped meal slots.
  - Active leaves management and instant cancellation.
- **⭐ Feedback & Bulletins:**
  - 5-star interactive rating system with feedback tags (`Tasty`, `Soft Rotis`, `Fast Counter`, etc.).
  - Student reviews with upvote/like system.
  - Official Mess Committee circulars and notice board.
- **📷 Staff POS Scanner Terminal:**
  - Kitchen preparation vs served counters.
  - Animated viewfinder for simulated scanning and manual token verification synced with student accounts.
- **📦 Single-File Portable Edition:**
  - `SmartMess-Portable.html` runs directly in any browser (even completely offline without Node or Python).

---

## 📁 Project Structure

```text
SmartMess/
├── index.html              # Main HTML entry point
├── styles.css              # Responsive Design System & CSS variables
├── js/
│   ├── app.js              # State management & event bus
│   ├── views.js            # Responsive templates & page views
│   ├── data.js             # Mock profiles, menu items & reviews
│   └── qr.js               # Deterministic SVG QR matrix generator
├── public/                 # Static assets and icons
├── SmartMess-Portable.html # Standalone all-in-one HTML bundle
├── render.yaml             # Render.com Blueprint configuration
├── server.py               # Local Python static server
├── package.json            # Scripts & build tooling
└── vite.config.js          # Vite build configuration
```

---

## 🛠️ Local Setup & Running

### Option 1: Using Vite (Node.js)
```bash
# Navigate to the folder
cd SmartMess

# Install dependencies (if needed)
npm install

# Start local dev server
npm run dev

# Build for production
npm run build
```
Open **`http://localhost:5173/`** in your browser.

### Option 2: Using Python (Zero Dependencies)
```bash
cd SmartMess
python server.py
```
Open **`http://127.0.0.1:5173/`** in your browser.

### Option 3: Double-Click Standalone
Double click **`SmartMess-Portable.html`** to open directly in Google Chrome, Microsoft Edge, or Safari without installing anything!

---

## 🚀 Deployment on Render.com

The project is pre-configured with a Render Blueprint (`render.yaml`):

| Setting | Value |
| :--- | :--- |
| **Type** | Static Site |
| **Root Directory** | `SmartMess` |
| **Build Command** | `npm run build` |
| **Publish Directory** | `dist` |
| **Auto-Deploy** | Yes (`on commit`) |

---

## 👤 Author
- **Developer:** Anurag Dwivedi
- **Email:** anuragdwivedi132021@gmail.com
- **GitHub:** [@anuragdwivedi321](https://github.com/anuragdwivedi321)
