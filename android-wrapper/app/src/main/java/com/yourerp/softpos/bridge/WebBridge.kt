package com.yourerp.softpos.bridge

import android.content.Context
import android.webkit.JavascriptInterface
import android.os.Build
import com.yourerp.softpos.printer.PrinterManager

class WebBridge(
    private val context: Context,
    private val paymentBridge: PaymentBridge,
    private val printerManager: PrinterManager
) {

    @JavascriptInterface
    fun startPayment(amountPaise: String, orderId: String) {
        val amount = amountPaise.toLongOrNull() ?: 0L
        paymentBridge.initiatePayment(amount, orderId)
    }

    @JavascriptInterface
    fun printReceipt(receiptJson: String) {
        printerManager.print(receiptJson)
    }

    @JavascriptInterface
    fun getDeviceSerial(): String {
        // Return hardware serial number or fallback
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            try {
                Build.getSerial()
            } catch (e: SecurityException) {
                "SERIAL_DENIED_${Build.MODEL}"
            }
        } else {
            @Suppress("DEPRECATION")
            Build.SERIAL ?: "SERIAL_UNKNOWN"
        }
    }
}

