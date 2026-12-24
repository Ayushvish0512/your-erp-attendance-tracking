# Goal Description

The goal of this Proof of Concept (PoC) is to build a Payment MVP validating the end-to-end integration flow:
**React Frontend (WebView) <--> Android Bridge <--> PhonePe Payment SDK/API <--> Backend Webhook callback**.

This is not a full-featured ERP yet. The design focuses on robustly demonstrating that a React POS UI can run inside a Native Android WebView container on a PhonePe POS terminal, communicate with the native PhonePe SDK via a JS bridge, process a payment, receive webhook callbacks, and update the UI.

We will build this in a monorepo structure:
- **`frontend/`**: React + Vite + Vanilla CSS
- **`backend/`**: FastAPI + SQLite
- **`android-wrapper/`**: Kotlin Android app with WebView, JS Bridge, PhonePe SDK Integration points, and Printer integration points.
- **`database/`**: SQL schema definition.
- **`docs/`**: API, payment, flow, and deployment documentation.

---

## User Review Required

> [!IMPORTANT]
> **PhonePe Integration Mode**
> Since this is a PoC, the PhonePe SDK implementation will feature a robust Mocking/Simulator mode in both the Android Wrapper and Backend (for callbacks). This allows verification in both local emulator environments and real hardware without requiring active production credentials.
>
> Please let me know if you have specific sandbox credentials or terminal details you'd like us to pre-configure in `.env` configurations.

---

## Open Questions

> [!NOTE]
> **Android Target SDK**
> We will target Android 10 (API Level 29) to Android 13 (API Level 33) as standard for POS terminals. Let us know if your physical PhonePe POS terminal runs a specific Android OS version.

---

## Proposed Changes

### Monorepo Infrastructure
We will initialize the monorepo root config files and standard configurations.

#### [NEW] [README.md](file:///d:/webbased%20projects/Your-ERP%20project/README.md)
Contains monorepo instructions, running commands, and high-level architectural details.

#### [NEW] [.gitignore](file:///d:/webbased%20projects/Your-ERP%20project/.gitignore)
Ignore files for Node, Python (FastAPI), Android, SQLite, and IDEs.

#### [NEW] [docker-compose.yml](file:///d:/webbased%20projects/Your-ERP%20project/docker-compose.yml)
Runs the React frontend and FastAPI backend concurrently.

---

### Database Layer
A simple SQL schema documenting the 4 core tables: `Users`, `Devices`, `Orders`, and `Payments`.

#### [NEW] [schema.sql](file:///d:/webbased%20projects/Your-ERP%20project/database/schema.sql)
SQL definition for SQLite tables.

---

### Backend (FastAPI API)
FastAPI service exposing login, order creation, payment status polling, and PhonePe callback webhook routes.

#### [NEW] [requirements.txt](file:///d:/webbased%20projects/Your-ERP%20project/backend/requirements.txt)
Python packages: `fastapi`, `uvicorn`, `sqlalchemy`, `pydantic`, `python-dotenv`, `pyjwt`, `passlib`.

#### [NEW] [.env](file:///d:/webbased%20projects/Your-ERP%20project/backend/.env)
Configuration values (JWT Secret, DB Path, PhonePe Credentials).

#### [NEW] [main.py](file:///d:/webbased%20projects/Your-ERP%20project/backend/app/main.py)
FastAPI application bootstrap and routers registration.

#### [NEW] [config.py](file:///d:/webbased%20projects/Your-ERP%20project/backend/app/config.py)
Configuration settings using Pydantic.

#### [NEW] [database.py](file:///d:/webbased%20projects/Your-ERP%20project/backend/app/db/database.py)
SQLAlchemy session and SQLite engine initialization.

#### [NEW] [models](file:///d:/webbased%20projects/Your-ERP%20project/backend/app/models/)
- [user.py](file:///d:/webbased%20projects/Your-ERP%20project/backend/app/models/user.py) - User representation.
- [device.py](file:///d:/webbased%20projects/Your-ERP%20project/backend/app/models/device.py) - POS Device metadata.
- [order.py](file:///d:/webbased%20projects/Your-ERP%20project/backend/app/models/order.py) - POS Orders.
- [payment.py](file:///d:/webbased%20projects/Your-ERP%20project/backend/app/models/payment.py) - Transaction-level logs.

#### [NEW] [schemas](file:///d:/webbased%20projects/Your-ERP%20project/backend/app/schemas/)
Pydantic schemas for requests and responses.

#### [NEW] [services](file:///d:/webbased%20projects/Your-ERP%20project/backend/app/services/)
Business logic for users, orders, device management, and webhook callbacks.

#### [NEW] [api](file:///d:/webbased%20projects/Your-ERP%20project/backend/app/api/)
- [auth.py](file:///d:/webbased%20projects/Your-ERP%20project/backend/app/api/auth.py)
- [orders.py](file:///d:/webbased%20projects/Your-ERP%20project/backend/app/api/orders.py)
- [payment.py](file:///d:/webbased%20projects/Your-ERP%20project/backend/app/api/payment.py)
- [webhook.py](file:///d:/webbased%20projects/Your-ERP%20project/backend/app/api/webhook.py)

---

### Frontend (React ERP UI)
A beautiful React POS application. It will feature:
- Clean styling with modern fonts (Outfit/Inter).
- CSS-variables for custom theme colors (glassmorphic cards, gradients, micro-animations on actions).
- Flow screens: Splash -> Login -> Dashboard -> Order Page -> Waiting Page -> Success Page.
- An Android Bridge client script that interfaces with the WebView JavaScript interface.

#### [NEW] [package.json](file:///d:/webbased%20projects/Your-ERP%20project/frontend/package.json)
Vite, React, React Router DOM, Axios.

#### [NEW] [vite.config.js](file:///d:/webbased%20projects/Your-ERP%20project/frontend/vite.config.js)
Vite configuration (running on port 5173).

#### [NEW] [App.jsx](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/App.jsx)
Router setup and layout.

#### [NEW] [main.jsx](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/main.jsx)
React DOM bootstrap.

#### [NEW] [index.css](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/index.css)
The comprehensive, premium styling foundation (CSS Variables, keyframe animations, glass effects).

#### [NEW] [components](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/components/)
- [Header.jsx](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/components/Header.jsx) - Header bar showing device status.
- [QuantityCard.jsx](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/components/QuantityCard.jsx) - Quantity selector (+ / - counters).
- [TotalCard.jsx](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/components/TotalCard.jsx) - Cart totals.
- [Button.jsx](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/components/Button.jsx) - Elegant, animated primary buttons.
- [Loader.jsx](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/components/Loader.jsx) - Custom spinning/processing animation.
- [StatusPopup.jsx](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/components/StatusPopup.jsx) - Overlay modal for errors or alerts.

#### [NEW] [pages](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/pages/)
- [Splash.jsx](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/pages/Splash.jsx) - Quick loading screens with fade-in Your-ERP-themed logo animations.
- [Login.jsx](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/pages/Login.jsx) - Login form.
- [Dashboard.jsx](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/pages/Dashboard.jsx) - Simple dashboard layout showing terminal metrics.
- [Order.jsx](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/pages/Order.jsx) - Checkout/POS counter ordering screen.
- [PaymentWaiting.jsx](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/pages/PaymentWaiting.jsx) - Waiting screen shown while POS is handling PhonePe payment.
- [PaymentSuccess.jsx](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/pages/PaymentSuccess.jsx) - Shows payment status success, option to print receipt.

#### [NEW] [bridge](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/bridge/)
- [androidBridge.js](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/bridge/androidBridge.js) - Facilitates calls from React to the Java bridge (`window.AndroidPOS.startPayment`).
- [callbackHandler.js](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/bridge/callbackHandler.js) - Exposes `window.onPaymentComplete` and `window.onPrintComplete` to allow Android to notify React.

#### [NEW] [services](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/services/)
- [api.js](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/services/api.js) - Axios instance setup with interceptors.
- [authService.js](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/services/authService.js)
- [orderService.js](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/services/orderService.js)
- [paymentService.js](file:///d:/webbased%20projects/Your-ERP%20project/frontend/src/services/paymentService.js)

---

### Android Wrapper
A native Kotlin project containing WebView configurations, Javascript interfaces for startPayment / printReceipt, and stubbing/bridging to PhonePe.

#### [NEW] [settings.gradle](file:///d:/webbased%20projects/Your-ERP%20project/android-wrapper/settings.gradle)
#### [NEW] [build.gradle](file:///d:/webbased%20projects/Your-ERP%20project/android-wrapper/build.gradle)
#### [NEW] [app/build.gradle](file:///d:/webbased%20projects/Your-ERP%20project/android-wrapper/app/build.gradle)
#### [NEW] [AndroidManifest.xml](file:///d:/webbased%20projects/Your-ERP%20project/android-wrapper/app/src/main/AndroidManifest.xml)
#### [NEW] [MainActivity.kt](file:///d:/webbased%20projects/Your-ERP%20project/android-wrapper/app/src/main/java/com/Your-ERP/softpos/MainActivity.kt)
Hosts the WebView, registers the JavaScript bridges, handles networking and permissions.

#### [NEW] [bridge](file:///d:/webbased%20projects/Your-ERP%20project/android-wrapper/app/src/main/java/com/Your-ERP/softpos/bridge/)
- [WebBridge.kt](file:///d:/webbased%20projects/Your-ERP%20project/android-wrapper/app/src/main/java/com/Your-ERP/softpos/bridge/WebBridge.kt) - General JS helper interfaces.
- [PaymentBridge.kt](file:///d:/webbased%20projects/Your-ERP%20project/android-wrapper/app/src/main/java/com/Your-ERP/softpos/bridge/PaymentBridge.kt) - JS interface exposing `startPayment` to React.
- [CallbackBridge.kt](file:///d:/webbased%20projects/Your-ERP%20project/android-wrapper/app/src/main/java/com/Your-ERP/softpos/bridge/CallbackBridge.kt) - Triggers UI updates back to React WebView.

#### [NEW] [payment](file:///d:/webbased%20projects/Your-ERP%20project/android-wrapper/app/src/main/java/com/Your-ERP/softpos/payment/)
- [PhonePeSDK.kt](file:///d:/webbased%20projects/Your-ERP%20project/android-wrapper/app/src/main/java/com/Your-ERP/softpos/payment/PhonePeSDK.kt) - Connects with the PhonePe merchant/EDC POS API. Integrates simulated mode.

#### [NEW] [printer](file:///d:/webbased%20projects/Your-ERP%20project/android-wrapper/app/src/main/java/com/Your-ERP/softpos/printer/)
- [PrinterManager.kt](file:///d:/webbased%20projects/Your-ERP%20project/android-wrapper/app/src/main/java/com/Your-ERP/softpos/printer/PrinterManager.kt) - Wrapper for local thermal POS printer controls (mocked for PoC, ready for native driver SDK binding).

---

### Docs
Documentation files detailing architecture.

#### [NEW] [API.md](file:///d:/webbased%20projects/Your-ERP%20project/docs/API.md)
#### [NEW] [FLOW.md](file:///d:/webbased%20projects/Your-ERP%20project/docs/FLOW.md)
#### [NEW] [PHONEPE.md](file:///d:/webbased%20projects/Your-ERP%20project/docs/PHONEPE.md)
#### [NEW] [DEPLOYMENT.md](file:///d:/webbased%20projects/Your-ERP%20project/docs/DEPLOYMENT.md)

---

## Verification Plan

### Automated Tests
- Run Python unit/integration tests for the backend (FastAPI router endpoints, DB operations, callback processing):
  `pytest`
- Run frontend health tests:
  `npm run build` in the `frontend` folder to guarantee clean transpilation.

### Manual Verification
1. **Frontend Local Dev Server**: Start backend and frontend, open `http://localhost:5173/` in a browser. Run mock checkout and verify React pages flow.
2. **Android WebView Mock Bridge test**: Open the web application using the browser developer tools to verify Javascript Bridge fallback simulation works.
3. **Android Studio Compile check**: Import the `android-wrapper` into Android Studio, review Gradle settings, compilation status, and Kotlin Bridge endpoints.

