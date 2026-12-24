import axios from 'axios';

// Dynamically target the host IP so that physical POS terminals can connect 
// directly to the backend running on the developer's workstation network.
const getBaseUrl = () => {
  const hostname = window.location.hostname;
  // If running inside WebView or local debug network, replace localhost with current host IP
  const port = '8000';
  return `http://${hostname}:${port}/api`;
};

const api = axios.create({
  baseURL: getBaseUrl(),
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request Interceptor: Attach authentication tokens
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('Your-ERP_pos_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;

