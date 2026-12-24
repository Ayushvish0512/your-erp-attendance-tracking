import api from './api';

export const loginOperator = async (username, password) => {
  try {
    const response = await api.post('/auth/login', { username, password });
    if (response.data && response.data.access_token) {
      localStorage.setItem('Your-ERP_pos_token', response.data.access_token);
      localStorage.setItem('Your-ERP_pos_user', JSON.stringify({
        username: response.data.username,
        role: response.data.role
      }));
    }
    return response.data;
  } catch (error) {
    const errorMsg = error.response?.data?.detail || "Connection to POS server failed";
    throw new Error(errorMsg);
  }
};

export const logoutOperator = () => {
  localStorage.removeItem('Your-ERP_pos_token');
  localStorage.removeItem('Your-ERP_pos_user');
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('Your-ERP_pos_user');
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => {
  return !!localStorage.getItem('Your-ERP_pos_token');
};

