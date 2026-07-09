# Coca-Cola SoftPOS Payment PoC MVP

This repository contains the monorepo for the SoftPOS Payment Proof of Concept (PoC). The primary goal of this application is to demonstrate that a React ERP/POS UI can run inside a native Android WebView wrapper on a PhonePe POS terminal, request a payment via the PhonePe SDK via a JS Bridge, handle the result callback, and update the UI accordingly.

## Project Structure

```
softpos-erp/
│
├── frontend/              # React + Vite (POS UI)
├── backend/               # FastAPI + SQLite (API, webhook callbacks)
├── android-wrapper/       # Android WebView + JS Bridge (Native APK)
├── database/
│   └── schema.sql         # SQL schema definitions for SQLite
├── docs/                  # API, Flow, and PhonePe Docs
└── docker-compose.yml     # Local orchestration
```

## How It Works: The JavaScript Bridge Flow

```
+---------------+           Javascript Call            +-------------------+
|  React UI in  | -----------------------------------> | Android WebView   |
|  WebView      |  window.AndroidPOS.startPayment()   | (Kotlin Wrapper)  |
+---------------+                                      +-------------------+
        ^                                                        |
        |                                                        | Android Intent
        |                                                        v
+---------------+            JS Bridge Callback        +-------------------+
|  React UI in  | <----------------------------------- | PhonePe POS SDK / |
|  WebView      |     window.onPaymentComplete()       | EDC App           |
+---------------+                                      +-------------------+
```

## Running the Application

### 1. Backend (FastAPI)
1. Navigate to the `backend/` directory.
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the development server:
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

### 2. Frontend (React)
1. Navigate to the `frontend/` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

### 3. Android Wrapper
1. Open the `android-wrapper` directory in Android Studio.
2. Connect a PhonePe POS Terminal or standard Android Emulator.
3. Configure `MainActivity.kt` with your local development machine's IP (e.g., `http://192.168.1.XX:5173`).
4. Click **Run** to install the APK.
