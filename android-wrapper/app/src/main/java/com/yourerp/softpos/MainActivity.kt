package com.yourerp.softpos

import android.annotation.SuppressLint
import android.os.Build
import android.os.Bundle
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.appcompat.app.AppCompatActivity
import com.yourerp.softpos.bridge.WebBridge
import com.yourerp.softpos.bridge.PaymentBridge
import com.yourerp.softpos.bridge.CallbackBridge
import com.yourerp.softpos.printer.PrinterManager

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private lateinit var callbackBridge: CallbackBridge
    private lateinit var printerManager: PrinterManager

    @SuppressLint("SetJavaScriptEnabled", "JavascriptInterface")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Initialize Native Views
        webView = WebView(this)
        setContentView(webView)

        // Setup local hardware managers
        printerManager = PrinterManager(this)
        callbackBridge = CallbackBridge(webView)

        // Configure WebView settings for SPA routing and JS Interop
        val settings: WebSettings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.loadWithOverviewMode = true
        settings.useWideViewPort = true
        settings.databaseEnabled = true
        
        // Allow Mixed Content for debugging local APIs over HTTP on HTTPS sites
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            settings.mixedContentMode = WebSettings.MIXED_CONTENT_ALWAYS_ALLOW
        }

        webView.webViewClient = object : WebViewClient() {
            override fun onPageFinished(view: WebView?, url: String?) {
                super.onPageFinished(view, url)
                // Inject any initialization scripts if needed
            }
        }

        // Register the JS Bridge object "AndroidPOS" containing the bridge interfaces
        // React triggers: window.AndroidPOS.startPayment(...) or window.AndroidPOS.printReceipt(...)
        val webBridge = WebBridge(
            context = this,
            paymentBridge = PaymentBridge(this, callbackBridge),
            printerManager = printerManager
        )
        webView.addJavascriptInterface(webBridge, "AndroidPOS")

        // Load the React URL
        // In local development, replace this with your machine's local IP (e.g. http://192.168.1.50:5173/)
        // In production compilation, load the build folder from asset: "file:///android_asset/dist/index.html"
        val devServerUrl = "http://10.0.2.2:5173" // Android Emulator default proxy for localhost
        webView.loadUrl(devServerUrl)
    }

    override fun onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack()
        } else {
            super.onBackPressed()
        }
    }
}

