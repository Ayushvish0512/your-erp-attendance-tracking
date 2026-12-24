# POS Transaction Navigation and JS Bridge Flow

This document maps the user navigation states and explains the callback sequence.

## 1. Page Flow Navigation

```
+------------+        Auto-check Auth        +-----------+
|   Splash   | ----------------------------> |   Login   |
+------------+                               +-----------+
      |                                            |
      | Authenticated                              | Success
      v                                            v
+------------+       Click "New Sale"        +-----------+
| Dashboard  | ----------------------------> |   Order   |
+------------+                               +-----------+
      ^                                            |
      |                                            | Receive Payment
      |                                            v
+------------+        Payment SUCCESS        +-----------------+
|  Success   | <---------------------------- | Payment Waiting |
+------------+                               +-----------------+
```

---

## 2. End-to-End Bridge Sequence Diagram

The sequence diagram below visualizes how the WebView container communicates with PhonePe SDK and loops status reports back.

```
React (WebView)              Android Container (Java)        FastAPI Backend           PhonePe POS/EDC
      |                                 |                          |                           |
      |-- 1. Create Order -------------->|                          |                           |
      |   (POST /api/orders)            |-- 2. Save Order Details->|                           |
      |                                 |<-- Order ID Created -----|                           |
      |                                 |                          |                           |
      |-- 3. startPayment(amt, ordId) ->|                          |                           |
      |   (Invokes JS Bridge)           |                          |                           |
      |                                 |-- 4. triggerPayment() -->|                           |
      |                                 |   (Initialise payment)   |                           |
      |                                 |                          |-- 5. Launch SDK Intent -->|
      |                                 |                          |   (Show Payment UI)       |
      |                                 |                          |                           |
      |                                 |                          |<-- 6. Swipe Card/Tap -----|
      |                                 |                          |   (Captures payment)      |
      |                                 |<-- 7. Returns Result ----|                           |
      |                                 |   (Success/Fail status)  |                           |
      |                                 |                          |                           |
      |                                 |-- 8. Callback Webhook -->|                           |
      |                                 |   (Syncs ledger state)   |                           |
      |                                 |                          |                           |
      |<-- 9. onPaymentComplete() ------|                          |                           |
      |   (React finishes waiting state)|                          |                           |
      |                                 |                          |                           |
      |-- 10. printReceipt() ---------->|                          |                           |
      |   (Triggers POS hardware print) |-- 11. Run thermal motor->|                           |
      |<-- 12. onPrintComplete() -------|                          |                           |
```
