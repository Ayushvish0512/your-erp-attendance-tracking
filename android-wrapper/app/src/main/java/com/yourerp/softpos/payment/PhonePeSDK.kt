package com.yourerp.softpos.payment

import android.content.Context
import kotlinx.coroutines.delay
import java.util.UUID

data class PhonePePaymentResponse(
    val success: Boolean,
    val phonepeTransactionId: String,
    val errorMessage: String?
)

class PhonePeSDK(private val context: Context) {

    /**
     * In a production SDK setup, this method wraps the native PhonePe Android SDK components
     * (e.g., initiating dynamic QR generation or launching intent card-swipe commands).
     * For our Payment PoC MVP, it simulates a realistic 3-second POS transaction lifecycle.
     */
    suspend fun triggerPaymentFlow(amountPaise: Long, orderId: String): PhonePePaymentResponse {
        // Simulate network delay representing POS transaction authentication
        delay(3000)

        // Simulate success/failure based on amount for verification testing
        // e.g. amount ending in 99 paise represents failure simulation
        if (amountPaise % 100L == 99L) {
            return PhonePePaymentResponse(
                success = false,
                phonepeTransactionId = "",
                errorMessage = "Transaction declined by card issuer bank."
            )
        }

        val phonepeTransactionId = "PE_TXN_" + UUID.randomUUID().toString().replace("-", "").substring(0, 16).uppercase()
        
        return PhonePePaymentResponse(
            success = true,
            phonepeTransactionId = phonepeTransactionId,
            errorMessage = null
        )
    }
}

