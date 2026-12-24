# Coca-Cola SoftPOS API Documentation

This document describes the endpoints exposed by the FastAPI backend server.

---

## 1. Authentication

### Sign In (Login)
Exposes endpoint to authorize terminal operators. Will auto-seed operator `your_erp_op` / `yourerp123` if not existing in the DB.

* **URL**: `/api/auth/login`
* **Method**: `POST`
* **Request Body**:
  ```json
  {
    "username": "your_erp_op",
    "password": "yourerp123"
  }
  ```
* **Success Response (Code 200)**:
  ```json
  {
    "access_token": "eyJhbGciOi...",
    "token_type": "bearer",
    "username": "your_erp_op",
    "role": "operator"
  }
  ```

---

## 2. Orders

### Create Order
Registers a transaction order on the POS.

* **URL**: `/api/orders`
* **Method**: `POST`
* **Headers**: `Authorization: Bearer <token>` (Optional fallback for mock client)
* **Request Body**:
  ```json
  {
    "total_amount": 5000, 
    "device_id": "SIM_SN_823192"
  }
  ```
  *(Note: Amount is specified in paise. e.g. 5000 = â‚¹50.00)*
* **Success Response (Code 200)**:
  ```json
  {
    "id": "ORD_4F83EA7B92C",
    "user_id": "MOCK_OPERATOR_ID",
    "device_id": "SIM_SN_823192",
    "total_amount": 5000,
    "currency": "INR",
    "status": "pending",
    "payment_id": null,
    "created_at": "2026-07-09T13:38:00.000Z",
    "updated_at": "2026-07-09T13:38:00.000Z"
  }
  ```

### Get Order Details
Query order state status.

* **URL**: `/api/orders/{id}`
* **Method**: `GET`
* **Success Response (Code 200)**:
  ```json
  {
    "id": "ORD_4F83EA7B92C",
    "user_id": "MOCK_OPERATOR_ID",
    "device_id": "SIM_SN_823192",
    "total_amount": 5000,
    "currency": "INR",
    "status": "completed",
    "payment_id": "PAY_92E83F02",
    "created_at": "2026-07-09T13:38:00.000Z",
    "updated_at": "2026-07-09T13:39:10.000Z"
  }
  ```

---

## 3. Payments & Devices

### Initiate Payment
Creates payment ledger tracking details for the order.

* **URL**: `/api/payment/start`
* **Method**: `POST`
* **Request Body**:
  ```json
  {
    "order_id": "ORD_4F83EA7B92C",
    "amount": 5000
  }
  ```
* **Success Response (Code 200)**:
  ```json
  {
    "payment_id": "PAY_92E83F02",
    "phonepe_transaction_id": "TXN_7D83BE9A2C",
    "amount": 5000,
    "status": "pending"
  }
  ```

### Get Device Configurations
Fetches POS profiles and PhonePe keys.

* **URL**: `/api/device/config?serial=SIM_SN_823192`
* **Method**: `GET`
* **Success Response (Code 200)**:
  ```json
  {
    "device_serial": "SIM_SN_823192",
    "device_name": "POS Terminal Wrapper",
    "status": "active",
    "config": {
      "merchantId": "YOUR_ERP_MERCHANT_POS",
      "terminalId": "TERMINAL_01",
      "saltKey": "099eb0cd-02cf-4e2a-8aca-3e6c6aff0399",
      "saltIndex": "1",
      "callbackUrl": "http://localhost:8000/api/payment/callback",
      "print_header": "Coca-Cola Refreshment",
      "enable_nfc": true,
      "environment": "sandbox"
    }
  }
  ```

---

## 4. Webhooks & Simulators

### PhonePe Payment Callback Webhook
Callback triggered by PhonePe backend upon payment execution.

* **URL**: `/api/payment/callback`
* **Method**: `POST`
* **Request Body**:
  ```json
  {
    "success": true,
    "code": "PAYMENT_SUCCESS",
    "message": "Payment completed successfully",
    "data": {
      "merchantTransactionId": "TXN_7D83BE9A2C",
      "transactionId": "TXN_7D83BE9A2C",
      "amount": 5000,
      "providerReferenceId": "PE_PROVIDER_REF_98123"
    }
  }
  ```
* **Success Response (Code 200)**:
  ```json
  {
    "status": "SUCCESS",
    "message": "Callback processed successfully"
  }
  ```

### Simulate Callback
Dev shortcut to manually force callback actions.

* **URL**: `/api/payment/simulate-callback?txn_id=TXN_7D83BE9A2C&success=true`
* **Method**: `POST`
* **Success Response (Code 200)**:
  ```json
  {
    "status": "SUCCESS",
    "transaction": "TXN_7D83BE9A2C",
    "order_status": "completed"
  }
  ```

