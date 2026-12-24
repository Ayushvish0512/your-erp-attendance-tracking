# PhonePe POS SDK Integration Guide

This guide documents the real-world PhonePe SDK integration checklist for the SoftPOS application.

## 1. Native SDK Initialization (Android)

To transition from the PoC Mock Simulator in `PhonePeSDK.kt` to the real SDK:

1. **Add Repository**: Add PhonePe Maven repository endpoints to `settings.gradle`.
2. **Add Dependency**:
   ```groovy
   implementation 'com.phonepe.android.sdk:pos-sdk:1.0.0' // verify latest version
   ```
3. **Initialize SDK in Application Class**:
   ```kotlin
   import com.phonepe.android.sdk.api.PhonePe

   class POSApplication : Application() {
       override fun onCreate() {
           super.onCreate()
           // Initialize with Merchant credentials
           PhonePe.init(this, PhonePe.Stage.SANDBOX, "YOUR_ERP_MERCHANT_POS")
       }
   }
   ```

---

## 2. Triggering POS Terminal Intent

To invoke the local EDC PhonePe app via Intent:

```kotlin
val intent = Intent("com.phonepe.android.sdk.pos.action.PAY")
intent.putExtra("amount", amountPaise)
intent.putExtra("merchantTxnId", phonepeTransactionId)
intent.putExtra("merchantId", merchantId)
intent.putExtra("terminalId", terminalId)

// Wait for Activity Result
activity.startActivityForResult(intent, PHONEPE_REQUEST_CODE)
```

---

## 3. Webhook callback security checksum

When PhonePe backend triggers webhook callback to `/api/payment/callback`, verify the authenticity of the notification:

1. Retrieve headers: `x-verify` and `x-verify-sha256`.
2. Calculate Sha256 hash:
   ```
   SHA256(Base64(Body) + SALT_KEY) + "###" + SALT_INDEX
   ```
3. Validate signature match prior to updating SQLite database.

