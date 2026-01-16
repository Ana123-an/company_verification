import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  TextField,
  Grid,
  Divider,
  CircularProgress,
  Avatar,
} from '@mui/material';
import { ArrowLeft, Upload, Save } from 'lucide-react';
import { RootState } from '../store/store';
import { companyService } from '../services/companyService';
import { setCompanyProfile, updateLogo, updateBanner } from '../store/slices/companySlice';
import { toast } from 'react-toastify';

export const Settings = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { profile } = useSelector((state: RootState) => state.company);
  const [loading, setLoading] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadingBanner, setUploadingBanner] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: profile || {},
  });

  useEffect(() => {
    if (profile) {
      reset(profile);
    }
  }, [profile, reset]);

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      const response = await companyService.updateProfile(data);

      if (response.success) {
        dispatch(setCompanyProfile(response.data));
        toast.success('Profile updated successfully!');
      }
    } catch (error: any) {
      toast.error(
        error.response?.data?.error || 'Failed to update profile'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    try {
      setUploadingLogo(true);
      const response = await companyService.uploadLogo(file);

      if (response.success) {
        dispatch(updateLogo(response.data.logo_url));
        toast.success('Logo uploaded successfully!');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to upload logo');
    } finally {
      setUploadingLogo(false);
    }
  };

  const handleBannerUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    try {
      setUploadingBanner(true);
      const response = await companyService.uploadBanner(file);

      if (response.success) {
        dispatch(updateBanner(response.data.banner_url));
        toast.success('Banner uploaded successfully!');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to upload banner');
    } finally {
      setUploadingBanner(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Button
          startIcon={<ArrowLeft size={20} />}
          onClick={() => navigate('/dashboard')}
          sx={{ mb: 2 }}
        >
          Back to Dashboard
        </Button>
        <Typography variant="h3" component="h1">
          Settings
        </Typography>
      </Box>

      <Paper elevation={3} sx={{ p: 4, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          Company Images
        </Typography>
        <Divider sx={{ mb: 3 }} />

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom>
              Company Logo
            </Typography>
            {profile?.logo_url && (
              <Avatar
                src={profile.logo_url}
                alt="Company Logo"
                sx={{ width: 120, height: 120, mb: 2 }}
              />
            )}
            <Button
              variant="contained"
              component="label"
              startIcon={uploadingLogo ? <CircularProgress size={20} /> : <Upload size={20} />}
              disabled={uploadingLogo}
            >
              Upload Logo
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleLogoUpload}
              />
            </Button>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom>
              Company Banner
            </Typography>
            {profile?.banner_url && (
              <Box
                component="img"
                src={profile.banner_url}
                alt="Company Banner"
                sx={{ width: '100%', maxHeight: 150, objectFit: 'cover', mb: 2, borderRadius: 1 }}
              />
            )}
            <Button
              variant="contained"
              component="label"
              startIcon={uploadingBanner ? <CircularProgress size={20} /> : <Upload size={20} />}
              disabled={uploadingBanner}
            >
              Upload Banner
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleBannerUpload}
              />
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom>
          Company Information
        </Typography>
        <Divider sx={{ mb: 3 }} />

        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Company Name"
                {...register('company_name', {
                  required: 'Company name is required',
                })}
                error={!!errors.company_name}
                helperText={errors.company_name?.message}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Industry"
                {...register('industry', {
                  required: 'Industry is required',
                })}
                error={!!errors.industry}
                helperText={errors.industry?.message}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Website"
                type="url"
                {...register('website')}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address"
                multiline
                rows={3}
                {...register('address', {
                  required: 'Address is required',
                })}
                error={!!errors.address}
                helperText={errors.address?.message}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="City"
                {...register('city', {
                  required: 'City is required',
                })}
                error={!!errors.city}
                helperText={errors.city?.message}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="State"
                {...register('state', {
                  required: 'State is required',
                })}
                error={!!errors.state}
                helperText={errors.state?.message}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Country"
                {...register('country', {
                  required: 'Country is required',
                })}
                error={!!errors.country}
                helperText={errors.country?.message}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Postal Code"
                {...register('postal_code', {
                  required: 'Postal code is required',
                })}
                error={!!errors.postal_code}
                helperText={errors.postal_code?.message}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Founded Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                {...register('founded_date')}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={4}
                {...register('description')}
              />
            </Grid>
          </Grid>

          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              startIcon={loading ? <CircularProgress size={20} /> : <Save size={20} />}
              disabled={loading}
            >
              Save Changes
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};
