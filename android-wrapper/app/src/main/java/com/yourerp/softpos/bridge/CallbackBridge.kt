package com.yourerp.softpos.bridge

import android.webkit.WebView

class CallbackBridge(private val webView: WebView) {

    fun sendPaymentSuccess(phonepeTxnId: String) {
        val script = "javascript:if(window.onPaymentComplete){ window.onPaymentComplete('SUCCESS', '$phonepeTxnId', ''); }"
        executeJavaScript(script)
    }

    fun sendPaymentFailure(errorMessage: String) {
        val escapedMessage = errorMessage.replace("'", "\\'")
        val script = "javascript:if(window.onPaymentComplete){ window.onPaymentComplete('FAILED', '', '$escapedMessage'); }"
        executeJavaScript(script)
    }

    fun sendPrintSuccess() {
        val script = "javascript:if(window.onPrintComplete){ window.onPrintComplete('SUCCESS', ''); }"
        executeJavaScript(script)
    }

    fun sendPrintFailure(errorMessage: String) {
        val escapedMessage = errorMessage.replace("'", "\\'")
        val script = "javascript:if(window.onPrintComplete){ window.onPrintComplete('FAILED', '$escapedMessage'); }"
        executeJavaScript(script)
    }

    private fun executeJavaScript(script: String) {
        webView.post {
            webView.evaluateJavascript(script, null)
        }
    }
}

