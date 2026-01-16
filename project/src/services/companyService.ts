import { api } from '../config/api';

export interface CompanyProfileData {
  company_name: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postal_code: string;
  website?: string;
  industry: string;
  founded_date?: string;
  description?: string;
  social_links?: Record<string, string>;
}

export const companyService = {
  createProfile: async (data: CompanyProfileData) => {
    const response = await api.post('/company/register', data);
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/company/profile');
    return response.data;
  },

  updateProfile: async (data: Partial<CompanyProfileData>) => {
    const response = await api.put('/company/profile', data);
    return response.data;
  },

  uploadLogo: async (file: File) => {
    const formData = new FormData();
    formData.append('logo', file);
    const response = await api.post('/company/upload-logo', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  uploadBanner: async (file: File) => {
    const formData = new FormData();
    formData.append('banner', file);
    const response = await api.post('/company/upload-banner', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};
