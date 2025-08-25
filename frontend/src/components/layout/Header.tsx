import React from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box,
  Container
} from '@mui/material';
import { useAuth } from '../../hooks/useAuth';

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    onNavigate('auth');
  };

  if (!user) {
    return (
      <AppBar position="static" sx={{ bgcolor: '#343a40' }}>
        <Container maxWidth="xl">
          <Toolbar>
            <Typography variant="h6" component="h1" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
              E-Commerce Store
            </Typography>
            <Button 
              color="inherit" 
              onClick={() => onNavigate('auth')}
              sx={{ '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' } }}
            >
              Login / Register
            </Button>
          </Toolbar>
        </Container>
      </AppBar>
    );
  }

  return (
    <AppBar position="static" sx={{ bgcolor: '#343a40' }}>
      <Container maxWidth="xl">
        <Toolbar>
          <Typography variant="h6" component="h1" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            E-Commerce Store
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Button
              color="inherit"
              onClick={() => onNavigate('products')}
              sx={{
                bgcolor: currentPage === 'products' ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' }
              }}
            >
              Products
            </Button>
            {user.role === 'ADMIN' && (
              <Button
                color="inherit"
                onClick={() => onNavigate('admin')}
                sx={{
                  bgcolor: currentPage === 'admin' ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                  '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' }
                }}
              >
                Admin
              </Button>
            )}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 2 }}>
              <Typography sx={{ fontWeight: 500 }}>
                Welcome, {user.firstName}!
              </Typography>
              <Button
                variant="contained"
                color="error"
                onClick={handleLogout}
                sx={{ 
                  bgcolor: '#dc3545',
                  '&:hover': { bgcolor: '#c82333' }
                }}
              >
                Logout
              </Button>
            </Box>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
