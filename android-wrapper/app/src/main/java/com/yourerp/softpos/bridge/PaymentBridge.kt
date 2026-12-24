package com.yourerp.softpos.bridge

import android.app.Activity
import android.widget.Toast
import com.yourerp.softpos.payment.PhonePeSDK
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

class PaymentBridge(
    private val activity: Activity,
    private val callbackBridge: CallbackBridge
) {
    private val phonePeSDK = PhonePeSDK(activity)

    fun initiatePayment(amountPaise: Long, orderId: String) {
        activity.runOnUiThread {
            Toast.makeText(activity, "Initiating PhonePe Payment: â‚¹${amountPaise / 100.0}", Toast.LENGTH_SHORT).show()
        }

        // Trigger PhonePe payment flow in the background
        CoroutineScope(Dispatchers.IO).launch {
            try {
                val response = phonePeSDK.triggerPaymentFlow(amountPaise, orderId)
                
                // Return result to React WebView
                if (response.success) {
                    callbackBridge.sendPaymentSuccess(response.phonepeTransactionId)
                } else {
                    callbackBridge.sendPaymentFailure(response.errorMessage ?: "Transaction failed")
                }
            } catch (e: Exception) {
                callbackBridge.sendPaymentFailure(e.message ?: "Internal Bridge Error")
            }
        }
    }
}

