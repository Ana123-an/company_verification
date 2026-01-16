import { api } from '../config/api';

export interface RegisterData {
  email: string;
  password: string;
  full_name: string;
  gender: string;
  mobile_no: string;
  signup_type?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export const authService = {
  register: async (data: RegisterData) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  login: async (data: LoginData) => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  verifyMobile: async (userId: string) => {
    const response = await api.post('/auth/verify-mobile', { user_id: userId });
    return response.data;
  },

  verifyEmail: async (userId: string) => {
    const response = await api.post('/auth/verify-email', { user_id: userId });
    return response.data;
  },
};
