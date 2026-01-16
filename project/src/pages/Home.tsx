import { useNavigate } from 'react-router-dom';
import { Container, Box, Typography, Button, Paper } from '@mui/material';
import { Building2, LogIn, UserPlus } from 'lucide-react';

export const Home = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Container maxWidth="md">
        <Paper elevation={6} sx={{ p: 6, textAlign: 'center' }}>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
            <Building2 size={64} color="#667eea" />
          </Box>
          <Typography variant="h2" component="h1" gutterBottom>
            Company Registration Portal
          </Typography>
          <Typography variant="h6" color="text.secondary" paragraph>
            Register your company, manage profiles, and streamline your business operations
          </Typography>
          <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<LogIn size={20} />}
              onClick={() => navigate('/login')}
              sx={{ px: 4, py: 1.5 }}
            >
              Login
            </Button>
            <Button
              variant="outlined"
              size="large"
              startIcon={<UserPlus size={20} />}
              onClick={() => navigate('/register')}
              sx={{ px: 4, py: 1.5 }}
            >
              Register
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};
