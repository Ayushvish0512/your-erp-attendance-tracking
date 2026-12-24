# Your-ERP - SoftPOS Payment PoC MVP

This repository contains the monorepo for the Your-ERP SoftPOS Payment Proof of Concept (PoC). The primary goal of this application is to demonstrate that a React ERP/POS UI can run inside a native Android WebView wrapper on a PhonePe POS terminal, request a payment via the PhonePe SDK via a JS Bridge, handle the result callback, and update the UI accordingly.

## Project Structure

```
your-erp/
├── frontend/              # React + Vite (POS UI)
├── backend/               # FastAPI + SQLite (API, webhook callbacks)
├── android-wrapper/       # Android WebView + JS Bridge (Native APK)
├── database/
│   └── schema.sql         # SQL schema definitions for SQLite
├── docs/                  # API, Flow, and PhonePe Docs
└── docker-compose.yml     # Local orchestration
```

## Capabilities

- **POS Dashboard** — View orders, totals, and payment status at a glance.
- **Order Management** — Create, view, and track POS orders.
- **Payment Flow** — Initiate PhonePe payments from the React UI via the Android JS bridge.
- **Auth** — User authentication and session handling via FastAPI backend.
- **Webhooks** — Receive and process payment webhook callbacks.
- **Android WebView Wrapper** — Runs the React UI natively on a PhonePe POS terminal with `window.AndroidPOS.startPayment()` bridge support.
- **SQLite Database** — Local persistence for orders, users, devices, and payments.

## What You Can Achieve

- Run a React-based POS interface inside a native Android WebView.
- Trigger PhonePe POS SDK payments from JavaScript via `window.AndroidPOS.startPayment()`.
- Receive payment completion callbacks via `window.onPaymentComplete()` and update the UI accordingly.
- Process orders end-to-end: order creation → payment initiation → payment result → order update.
- Deploy a FastAPI backend to serve the POS API and webhook endpoints.
- Build and install a native APK on a PhonePe POS terminal or Android emulator.

## How to Tailor for Your Use

### Frontend (`frontend/`)
- Edit `src/pages/Order.jsx`, `src/pages/Payment*.jsx`, and `src/pages/Dashboard.jsx` to match your POS workflow.
- Update `src/services/api.js`, `authService.js`, `orderService.js`, and `paymentService.js` to point at your API base URL.
- Replace branding and theming in `src/index.css` and components (`Button.jsx`, `Header.jsx`, `StatusPopup.jsx`, etc.).
- Modify `src/bridge/androidBridge.js` and `callbackHandler.js` if you use a different payment SDK or bridge contract.

### Backend (`backend/`)
- Configure `app/config.py` with your database URL, JWT secret, and environment variables.
- Extend `app/api/auth.py`, `orders.py`, `payment.py`, and `webhook.py` for additional endpoints.
- Adjust models in `app/models/` and schemas in `app/schemas/` to match your data requirements.
- Update `requirements.txt` if you add Python dependencies.

### Android Wrapper (`android-wrapper/`)
- Open in Android Studio and configure `MainActivity.kt` with your development machine's IP (e.g., `http://192.168.1.XX:5173`).
- Customize the WebView settings and JS bridge injection for your terminal hardware.

## Running the Application

### 1. Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 2. Frontend (React)
```bash
cd frontend
npm install
npm run dev
```

### 3. Android Wrapper
1. Open the `android-wrapper` directory in Android Studio.
2. Connect a PhonePe POS Terminal or standard Android Emulator.
3. Configure `MainActivity.kt` with your local development machine's IP (e.g., `http://192.168.1.XX:5173`).
4. Click **Run** to install the APK.

## Searchable Topics

This repository is indexed for the following topics:

- **Login tracking** – operator login audit with device ID, IP address, and location (`docs/LOGIN_TRACKING_GUIDE.md`)
- **Job expectations** – roles and responsibilities for Your-ERP POS operators (`docs/JOB_EXPECTATIONS_POS_OPERATOR.md`)
- **PhonePe POS machine** – integration guide for the PhonePe POS terminal (`docs/PHONEPE_POS_MACHINE_GUIDE.md`)
- **Repository overview** – full project structure and features (`docs/REPOSITORY_OVERVIEW.md`)
- **POS operator experience** – day-to-day workflow for cashiers and retailers using this softpos

## Tech Stack

- **Frontend:** React 18, Vite, React Router
- **Backend:** FastAPI, SQLAlchemy, SQLite, Pydantic, PyJWT, Passlib
- **Mobile:** Android WebView + Kotlin, PhonePe POS SDK
