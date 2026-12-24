/**
 * Registers Java/Kotlin WebView callbacks on the window object
 */
export const registerAndroidCallbacks = ({ onPaymentResult, onPrintResult }) => {
  console.log("[Bridge] Registering global Android event listeners...");

  // Expose onPaymentComplete callback for the Java wrapper
  window.onPaymentComplete = (status, phonepeTxnId, errorMsg) => {
    console.log(`[Bridge Callback] Payment Finished: Status=${status}, TxId=${phonepeTxnId}, Err=${errorMsg}`);
    if (onPaymentResult) {
      onPaymentResult({ status, phonepeTxnId, errorMsg });
    }
  };

  // Expose onPrintComplete callback for the Java wrapper
  window.onPrintComplete = (status, errorMsg) => {
    console.log(`[Bridge Callback] Print Finished: Status=${status}, Err=${errorMsg}`);
    if (onPrintResult) {
      onPrintResult({ status, errorMsg });
    }
  };
};

export const unregisterAndroidCallbacks = () => {
  delete window.onPaymentComplete;
  delete window.onPrintComplete;
  console.log("[Bridge] Unregistered global Android event listeners.");
};
