import api from './api';

// Retrieve unique serial or fallback
const getDeviceSerial = () => {
  if (window.AndroidPOS && typeof window.AndroidPOS.getDeviceSerial === 'function') {
    return window.AndroidPOS.getDeviceSerial();
  }
  
  let localSerial = localStorage.getItem('Your-ERP_device_serial');
  if (!localSerial) {
    localSerial = 'SIM_SN_' + Math.random().toString(36).substr(2, 9).toUpperCase();
    localStorage.setItem('Your-ERP_device_serial', localSerial);
  }
  return localSerial;
};

export const createOrder = async (amountInPaise) => {
  try {
    const payload = {
      total_amount: amountInPaise,
      device_id: getDeviceSerial()
    };
    const response = await api.post('/orders', payload);
    return response.data;
  } catch (error) {
    const errorMsg = error.response?.data?.detail || "Failed to create order on server";
    throw new Error(errorMsg);
  }
};

export const getOrderDetails = async (orderId) => {
  try {
    const response = await api.get(`/orders/${orderId}`);
    return response.data;
  } catch (error) {
    const errorMsg = error.response?.data?.detail || "Failed to retrieve order status";
    throw new Error(errorMsg);
  }
};

