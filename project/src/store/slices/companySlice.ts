import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CompanyProfile {
  id: string;
  owner_id: string;
  company_name: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postal_code: string;
  website?: string;
  logo_url?: string;
  banner_url?: string;
  industry: string;
  founded_date?: string;
  description?: string;
  social_links?: Record<string, string>;
}

interface CompanyState {
  profile: CompanyProfile | null;
  loading: boolean;
}

const initialState: CompanyState = {
  profile: null,
  loading: false,
};

const companySlice = createSlice({
  name: 'company',
  initialState,
  reducers: {
    setCompanyProfile: (state, action: PayloadAction<CompanyProfile>) => {
      state.profile = action.payload;
    },
    clearCompanyProfile: (state) => {
      state.profile = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    updateLogo: (state, action: PayloadAction<string>) => {
      if (state.profile) {
        state.profile.logo_url = action.payload;
      }
    },
    updateBanner: (state, action: PayloadAction<string>) => {
      if (state.profile) {
        state.profile.banner_url = action.payload;
      }
    },
  },
});

export const {
  setCompanyProfile,
  clearCompanyProfile,
  setLoading,
  updateLogo,
  updateBanner,
} = companySlice.actions;
export default companySlice.reducer;
