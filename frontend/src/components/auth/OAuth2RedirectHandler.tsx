import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Box, CircularProgress, Typography } from '@mui/material';

const OAuth2RedirectHandler: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { setToken } = useAuth();

  useEffect(() => {
    const token = searchParams.get('token');
    const error = searchParams.get('error');

    if (token) {
      // Store the token and redirect to home
      localStorage.setItem('token', token);
      setToken(token);
      navigate('/', { replace: true });
    } else if (error) {
      // Redirect to login with error
      navigate('/login?error=' + encodeURIComponent(error), { replace: true });
    } else {
      // No token or error, redirect to login
      navigate('/login', { replace: true });
    }
  }, [searchParams, navigate, setToken]);

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f8f9fa"
    >
      <Box textAlign="center">
        <CircularProgress size={40} />
        <Typography variant="body1" color="textSecondary" sx={{ mt: 2 }}>
          Processing OAuth login...
        </Typography>
      </Box>
    </Box>
  );
};

export default OAuth2RedirectHandler;
