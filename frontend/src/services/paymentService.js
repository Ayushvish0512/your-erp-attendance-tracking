import api from './api';
import { startAndroidPayment } from '../bridge/androidBridge';

export const initiatePayment = async (orderId, amountInPaise) => {
  try {
    // 1. Register the payment intention with the FastAPI backend
    const response = await api.post('/payment/start', {
      order_id: orderId,
      amount: amountInPaise
    });
    
    const paymentData = response.data; // Includes local phonepe_transaction_id
    
    // 2. Direct React page to invoke the native Android WebView bridge
    startAndroidPayment(amountInPaise, orderId);
    
    return paymentData;
  } catch (error) {
    const errorMsg = error.response?.data?.detail || "Failed to initiate payment transaction";
    throw new Error(errorMsg);
  }
};

// Force callback webhook simulation from browser developer tools
export const simulateServerCallback = async (phonepeTxnId, success = true) => {
  try {
    const response = await api.post(`/payment/simulate-callback?txn_id=${phonepeTxnId}&success=${success}`);
    return response.data;
  } catch (error) {
    const errorMsg = error.response?.data?.detail || "Failed to simulate callback webhook";
    throw new Error(errorMsg);
  }
};
