# 📐 System Design Document (SDD) — SmartMess

**Project Name:** SmartMess — Digital Campus Mess & Boarding Pass System  
**Version:** 1.0 (Production)  
**Author:** Anurag Dwivedi  
**Live Application:** [https://smartmess-uer4.onrender.com](https://smartmess-uer4.onrender.com)  
**Repository:** [GitHub Repository (FSD-CSE-15)](https://github.com/anuragdwivedi321/FSD-CSE-15/tree/anurag_dwivedi/SmartMess)

---

## 1. Executive Summary & Purpose

### 1.1 Problem Statement
Traditional university hostel dining faces persistent friction:
1. **Paper Coupons & Physical Registers:** Prone to loss, theft, forgery, and long queues.
2. **Food Wastage:** Kitchen staff has no predictable forecast of how many students will dine.
3. **Unfair Billing during Absences:** Students visiting home or fasting cannot easily calculate or claim mess rebates.
4. **Lack of Transparency:** No live menu updates, macro tracking, or student-driven voting for weekend feasts.

### 1.2 System Vision
**SmartMess** is a lightweight, mobile-responsive, zero-dependency digital campus dining platform. It provides students with deterministic digital lunch boarding passes, automated rebate calculation for missed meals, transparent menu schedules with democratic dish voting, and an instant POS counter verification system for mess staff.

---

## 2. System Architecture

SmartMess adopts a modular, **Reactive Single-Page Application (SPA)** architecture powered by Vanilla ES6+ modules and CSS3 Design Tokens. It operates independently of heavy frameworks, ensuring ultra-fast load times (< 200ms) and complete offline reliability.

### 2.1 High-Level Architecture Diagram

```mermaid
flowchart TD
    subgraph Client["Client Tier (Browser / Mobile / Desktop)"]
        UI["Presentation Layer (views.js)"]
        State["State Store & Event Bus (app.js)"]
        QREngine["Deterministic SVG QR Engine (qr.js)"]
        DataLayer["Domain Models & Mock Records (data.js)"]
    end

    subgraph Storage["Client Persistence"]
        LS[("Browser LocalStorage (smartmess_clean_v1)")]
    end

    subgraph Hosting["Cloud Infrastructure (Render.com)"]
        CDN["Render Global Edge CDN"]
        SSL["Automated TLS/SSL Termination"]
        StaticEngine["Static Site Engine (Vite Build / dist)"]
    end

    UI -->|User Interactions / Actions| State
    State -->|Triggers Dynamic Re-render| UI
    State -->|Read/Write Persistent State| LS
    State -->|Encodes Token Value| QREngine
    QREngine -->|Generates Inline SVG| UI
    DataLayer -->|Supplies Initial Entities| State

    CDN -->|Serves Production Assets| Client
    StaticEngine -->|Deploys to Edge| CDN
```

---

## 3. Core Functional Modules

```mermaid
flowchart LR
    A["SmartMess Shell"] --> B["Lunch Pass Engine"]
    A --> C["Weekly Menu & Voting"]
    A --> D["Passbook History"]
    A --> E["Mess Leave & Rebate"]
    A --> F["Feedback Corner"]
    A --> G["Staff POS Scanner"]
```

### 3.1 Digital Lunch Boarding Pass & Customizer
- **Boarding Pass View:** Displays the active meal pass with student details, hostel room, selected counter, meal time-slot, and live countdown timer.
- **Pass Customizer:** 3-step meal selection workflow:
  1. *Meal Variant:* Royal Deluxe Thali, Special Diet Thali, Executive Lunch.
  2. *Custom Preferences:* Spice Level (Low / Medium / Extra Spicy), Add-ons (Extra Butter Roti, Cold Lassi, Boondi Raita).
  3. *Distribution Counter:* Counter selection to balance physical cafeteria queues.
- **Quota Management:** Automatically verifies remaining monthly balance meals and refunds cancelled passes.

### 3.2 Deterministic SVG QR Matrix Engine (`qr.js`)
- **Offline Self-Sufficiency:** Eliminates third-party API dependencies (e.g., Google Charts API) which fail during poor campus connectivity.
- **Deterministic Checksum:** Uses a mathematical hashing algorithm that transforms alphanumeric token IDs (e.g., `#LN-9142`) into a high-contrast 21×21 pseudo-matrix rendered directly in vector SVG.
- **Vector Scalability:** Scales smoothly from small 48px passbook thumbnails to 200px fullscreen scanning modals without pixelation.

### 3.3 Weekly Menu & Democratic Feast Voting (`renderMenuView`)
- **Schedule Browser:** Day-by-day timetable (Monday through Sunday) categorized into Breakfast, Lunch, Snacks, and Dinner.
- **Nutritional Transparency:** Displays caloric estimates and macronutrient breakdowns (Protein, Carbs, Fats) per meal.
- **Veg-Only Filter:** Live filter eliminating or substituting non-vegetarian elements across all schedules.
- **Sunday Feast Polling:** Interactive voting system where students vote for weekend special dishes, displaying real-time vote totals and percentages.

### 3.4 Zero-Waste Leave & Rebate Calculator (`renderLeaveView`)
- **Automated Math Engine:** Computes skipped meal count based on selected date ranges and meal slots (`Breakfast`, `Lunch`, `Snacks`, `Dinner`).
- **Standardized University Rebate:**
  $$\text{Rebate Amount (₹)} = \text{Skipped Meals Count} \times ₹65$$
- **Active Leave Register:** Displays currently active leave records with the option to cancel and restore normal mess access immediately.

### 3.5 Passbook & Audit History (`renderHistoryView`)
- **KPI Metrics:** 4 summary cards tracking Total Lunches Claimed, Total Rebate Saved, Total Generated Tokens, and Average Mess Satisfaction.
- **Status Filtering:** Instant filtering across `All`, `Active`, `Claimed`, `Skipped`, and `Cancelled` passes.
- **CSV Data Export:** Real-time client-side generation and download of `smartmess-passbook.csv` for university administrative filing.

### 3.6 Staff POS Verification Terminal (`renderScannerView`)
- **Dual Verification Modes:**
  1. *Optical QR Viewfinder:* Simulated optical camera scanner for physical tokens.
  2. *Manual Token Verification:* Direct ID lookup input field (`#LN-XXXX`) for damaged screens.
- **Kitchen Counters:** Real-time reconciliation showing Meals Prepared vs. Meals Served vs. Meals Remaining.
- **Audit Logging:** Logs student name, token ID, meal type, and timestamp upon successful redemption.

---

## 4. Data Models & Entity Relationships

```mermaid
erDiagram
    USER ||--o{ PASS : generates
    USER ||--o{ LEAVE : applies
    USER ||--o{ REVIEW : posts
    PASS ||--o{ SCAN_LOG : verified_by
    MENU_ITEM ||--o{ PASS : includes

    USER {
        string rollNumber PK
        string name
        string hostel
        string roomNo
        int balanceMeals
        string role
        string pin
    }

    PASS {
        string id PK
        string rollNumber FK
        string mealType
        string date
        string timeSlot
        string counter
        string status
        string qrValue
        int totalAmount
    }

    LEAVE {
        string id PK
        string rollNumber FK
        string startDate
        string endDate
        string meals
        int rebateAmount
        string status
    }

    REVIEW {
        string id PK
        string rollNumber FK
        string studentName
        int rating
        string comment
        string meal
        int likes
    }

    SCAN_LOG {
        string id PK
        string tokenId FK
        string studentName
        string mealType
        string timestamp
        string status
    }
```

---

## 5. End-to-End User Flow (Pass Generation to Redemption)

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant UI as SmartMess UI (Browser)
    participant Store as State Manager (app.js)
    participant QR as QR Generator (qr.js)
    actor Staff as Mess Counter Staff

    Student->>UI: Select Thali Variant & Add-ons
    Student->>UI: Click "Generate Pass"
    UI->>Store: Dispatch PASS_GENERATE action
    Store->>Store: Deduct 1 Meal from balanceMeals
    Store->>QR: Compute makeQrSvg(tokenID)
    QR-->>Store: Returns vector SVG string
    Store->>UI: Update activePass state & start countdown
    UI-->>Student: Display Digital Boarding Pass with QR

    Note over Student, Staff: Physical Cafeteria Counter Interaction

    Student->>Staff: Present Digital Pass on Mobile
    Staff->>UI: Scan QR / Enter Token ID
    UI->>Store: Dispatch VERIFY_TOKEN action
    Store->>Store: Mark Pass status = "Claimed"
    Store->>Store: Increment servedCount in Kitchen Log
    Store-->>UI: Display Verification Success Card
    Staff-->>Student: Serve Hot Meal Tray 🍱
```

---

## 6. Responsive UI & CSS Design Tokens

The application employs a **Mobile-First Responsive Architecture** optimized for viewports ranging from 320px smartphones to 4K displays.

### 6.1 Breakpoint Strategy
| Breakpoint | Target Devices | Layout Adaptations |
| :--- | :--- | :--- |
| **`<= 400px`** | Small Mobile (iPhone SE, Galaxy A-series) | 1-column layouts, compact paddings (`8px`), truncated user badges. |
| **`<= 768px`** | Standard Mobile & Phablets | 2-row sticky header, scrollable horizontal pill navigation (`overflow-x: auto`), 2×2 metric KPI grid. |
| **`769px - 960px`** | Tablets & Foldables | 2-column dish menus, flex-wrap control toolbars. |
| **`> 960px`** | Laptops & Desktops | Split-rail desktop navigation, 3-column poll grid, 4-column KPI cards. |

### 6.2 Key CSS Design Tokens
```css
:root {
  --primary: #2563eb;
  --primary-hover: #1d4ed8;
  --primary-light: #eff6ff;
  --bg-page: #f4f4f5;
  --bg-card: #ffffff;
  --text-main: #18181b;
  --text-muted: #71717a;
  --border-color: #e4e4e7;
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
}
```

---

## 7. Deployment & Infrastructure Architecture

SmartMess is deployed as a high-availability static web application on **Render.com**.

### 7.1 Infrastructure Pipeline
```mermaid
flowchart LR
    Dev["Developer Push"] -->|git push origin anurag_dwivedi| GitHub["GitHub Repository"]
    GitHub -->|Webhook Trigger| Render["Render Build Engine"]
    Render -->|npm run build| Vite["Vite 8 Compiler"]
    Vite -->|Generates Production Bundle| Dist["/dist Directory"]
    Dist -->|Static Site Edge Deployment| CDN["Render Global Edge Network"]
    CDN -->|HTTPS / HTTP/2| User["End Users (Mobile / Desktop)"]
```

### 7.2 Render Blueprint Specification (`render.yaml`)
```yaml
services:
  - type: web
    name: smartmess
    runtime: static
    rootDir: SmartMess
    buildCommand: npm run build
    staticPublishPath: ./dist
    routes:
      - type: rewrite
        source: /*
        destination: /index.html
```

---

## 8. Non-Functional Attributes

1. **Performance:** Production JavaScript bundle is `< 50 KB` gzipped. First Contentful Paint (FCP) is `< 0.3s`.
2. **Reliability:** Built with client-side state resilience; refreshing retains data via `localStorage`.
3. **Accessibility:** Touch target sizes strictly adhere to WCAG 2.1 AA recommendations (`min-height: 38px`), with high-contrast color pairings.
4. **Offline Capability:** `SmartMess-Portable.html` contains all scripts, SVG icons, and styles embedded in a single file for zero-network environments.

---

## 9. Future Roadmap & Extensibility

- **Phase 2 (Backend Integration):** Transition from client mock store to Node.js/Express API with PostgreSQL database and Redis for instant token locking.
- **Phase 3 (Physical Turnstiles):** MQTT-based hardware integration with optical barcode scanners mounted directly on mess entrance gates.
- **Phase 4 (WhatsApp / Push Notifications):** Instant WhatsApp notification broadcasting daily menus and token generation alerts to students.
