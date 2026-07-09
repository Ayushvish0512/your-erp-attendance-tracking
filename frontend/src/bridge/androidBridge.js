/**
 * Android WebView Bridge interface Client
 */
export const startAndroidPayment = (amountPaise, orderId) => {
  console.log(`[Bridge] Initiating payment for Order ${orderId}, Amount: ₹${(amountPaise / 100).toFixed(2)}`);
  
  // Check if running inside Android POS WebView wrapper
  if (window.AndroidPOS && typeof window.AndroidPOS.startPayment === 'function') {
    window.AndroidPOS.startPayment(amountPaise.toString(), orderId);
    return true;
  }
  
  // Browser fallback for testing / simulation
  console.warn("[Bridge] AndroidPOS bridge interface not found. Launching local browser simulation...");
  
  // Trigger a mock callback after 3 seconds
  setTimeout(() => {
    // Generate a mock PhonePe transaction ID
    const mockTxId = "TXN_MOCK_" + Math.random().toString(36).substr(2, 9).toUpperCase();
    if (window.onPaymentComplete) {
      // Simulate successful payment
      window.onPaymentComplete("SUCCESS", mockTxId, "");
    }
  }, 3000);
  
  return false;
};

export const startAndroidPrint = (receiptJson) => {
  console.log("[Bridge] Triggering print receipt command", receiptJson);
  
  if (window.AndroidPOS && typeof window.AndroidPOS.printReceipt === 'function') {
    window.AndroidPOS.printReceipt(JSON.stringify(receiptJson));
    return true;
  }
  
  console.warn("[Bridge] AndroidPOS printer bridge interface not found.");
  
  // Browser simulation
  setTimeout(() => {
    if (window.onPrintComplete) {
      window.onPrintComplete("SUCCESS", "");
    }
  }, 1500);
  
  return false;
};
