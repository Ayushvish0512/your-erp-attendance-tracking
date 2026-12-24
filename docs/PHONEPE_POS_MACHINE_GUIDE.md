# PhonePe POS Machine – Your-ERP Integration Guide

## What Is the PhonePe POS Machine?

The PhonePe POS machine is a point-of-sale terminal that lets merchants accept digital payments from customers using PhonePe UPI, cards, and wallets. It is widely used across Indian retail stores, restaurants, and service counters.

Your-ERP SoftPOS is designed to run a React-based POS interface inside an Android WebView on a PhonePe POS terminal. Instead of a separate cash register, the PhonePe POS machine itself becomes the checkout terminal.

## How Your-ERP Connects to the PhonePe POS Machine

### The Android WebView Wrapper
- Your-ERP includes an `android-wrapper` directory with a native Android WebView app.
- The React UI loads inside the WebView, so operators use a familiar web interface on the PhonePe POS terminal hardware.

### JavaScript Bridge for Payments
- `window.AndroidPOS.startPayment()` is exposed by the Android wrapper.
- The React frontend calls this bridge method to request a payment through the PhonePe POS SDK.
- `window.onPaymentComplete()` receives the result back from the PhonePe POS machine and updates the React UI.

### Backend Support
- The FastAPI backend (`backend/`) handles order creation, payment webhooks, and transaction records.
- Webhook callbacks from PhonePe are processed to confirm payment status.

## Setup Steps for the PhonePe POS Terminal

1. Open `android-wrapper` in Android Studio.
2. Configure `MainActivity.kt` with your development machine's IP (for example, `http://192.168.1.XX:5173`).
3. Build and install the APK on the PhonePe POS terminal or Android emulator.
4. Start the Your-ERP backend with `uvicorn app.main:app --reload`.
5. Start the frontend with `npm run dev` inside `frontend/`.
6. Open the POS UI inside the WebView on the PhonePe POS machine.

## What the Operator Sees on the PhonePe POS Machine

- **Splash screen** – branded Your-ERP loading screen.
- **Login** – operator signs in with unique credentials.
- **Dashboard** – today's orders, totals, and payment status.
- **Order screen** – create and edit customer orders.
- **Payment screen** – initiate PhonePe payment via the JS bridge.
- **Payment Waiting screen** – shows while the customer pays on the PhonePe POS terminal.
- **Payment Success screen** – confirms the transaction and offers receipt printing.

## Keywords

phonepe pos machine, phonepe pos terminal, your-erp softpos, phonepe pos sdk integration, android webview pos, phonepe payment pos, pos machine repository, phonepe pos setup guide, digital payment pos terminal, your-erp phonepe integration
