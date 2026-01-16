import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  CircularProgress,
  Avatar,
} from '@mui/material';
import { Building2, Settings, LogOut, User } from 'lucide-react';
import { RootState } from '../store/store';
import { companyService } from '../services/companyService';
import { authService } from '../services/authService';
import { setCompanyProfile } from '../store/slices/companySlice';
import { setUser, logout } from '../store/slices/authSlice';
import { CompanyRegistrationForm } from '../components/CompanyRegistrationForm';
import { toast } from 'react-toastify';

export const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const { profile } = useSelector((state: RootState) => state.company);
  const [loading, setLoading] = useState(true);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const [userResponse, companyResponse] = await Promise.all([
        authService.getProfile(),
        companyService.getProfile(),
      ]);

      if (userResponse.success) {
        dispatch(setUser(userResponse.data));
      }

      if (companyResponse.success && companyResponse.data) {
        dispatch(setCompanyProfile(companyResponse.data));
      } else {
        setShowRegistrationForm(true);
      }
    } catch (error: any) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
    toast.success('Logged out successfully');
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (showRegistrationForm && !profile) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <CompanyRegistrationForm />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4,
        }}
      >
        <Typography variant="h3" component="h1">
          Dashboard
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<Settings size={20} />}
            onClick={() => navigate('/settings')}
          >
            Settings
          </Button>
          <Button
            variant="outlined"
            color="error"
            startIcon={<LogOut size={20} />}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <User size={24} style={{ marginRight: 8 }} />
                <Typography variant="h5">User Profile</Typography>
              </Box>
              <Box sx={{ mt: 2 }}>
                <Typography variant="body1">
                  <strong>Name:</strong> {user?.full_name}
                </Typography>
                <Typography variant="body1">
                  <strong>Email:</strong> {user?.email}
                </Typography>
                <Typography variant="body1">
                  <strong>Mobile:</strong> {user?.mobile_no}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {profile && (
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Building2 size={24} style={{ marginRight: 8 }} />
                  <Typography variant="h5">Company Profile</Typography>
                </Box>
                <Box sx={{ mt: 2 }}>
                  {profile.logo_url && (
                    <Box sx={{ mb: 2 }}>
                      <Avatar
                        src={profile.logo_url}
                        alt="Company Logo"
                        sx={{ width: 80, height: 80 }}
                      />
                    </Box>
                  )}
                  <Typography variant="body1">
                    <strong>Company:</strong> {profile.company_name}
                  </Typography>
                  <Typography variant="body1">
                    <strong>Industry:</strong> {profile.industry}
                  </Typography>
                  <Typography variant="body1">
                    <strong>Location:</strong> {profile.city}, {profile.state},{' '}
                    {profile.country}
                  </Typography>
                  {profile.website && (
                    <Typography variant="body1">
                      <strong>Website:</strong>{' '}
                      <a
                        href={profile.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {profile.website}
                      </a>
                    </Typography>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        )}

        {profile?.banner_url && (
          <Grid item xs={12}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Company Banner
              </Typography>
              <Box
                component="img"
                src={profile.banner_url}
                alt="Company Banner"
                sx={{ width: '100%', maxHeight: 300, objectFit: 'cover', borderRadius: 1 }}
              />
            </Paper>
          </Grid>
        )}

        {profile?.description && (
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                About Company
              </Typography>
              <Typography variant="body1">{profile.description}</Typography>
            </Paper>
          </Grid>
        )}
      </Grid>
    </Container>
  );
};
