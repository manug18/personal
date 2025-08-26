import React, { useState } from 'react';
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Alert,
  Paper,
  Divider,
  Stack,
} from '@mui/material';
import { Google as GoogleIcon, GitHub as GitHubIcon } from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../hooks/useAuth';

interface LoginForm {
  email: string;
  password: string;
}

interface RegisterForm {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const AuthForm: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { login, register, loading, error, clearError } = useAuth();

  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm<LoginForm & RegisterForm>();

  const onSubmit = async (data: LoginForm & RegisterForm) => {
    clearError();
    try {
      if (isLogin) {
        await login(data.email, data.password);
      } else {
        if (data.password !== data.confirmPassword) {
          return;
        }
        await register(data.firstName, data.lastName, data.email, data.password);
      }
    } catch {
      // Error handled by auth context
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    reset();
    clearError();
  };

  const password = watch('password');

  const handleOAuthLogin = (provider: string) => {
    window.location.href = `http://localhost:8080/oauth2/authorize/${provider}`;
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h2" align="center" gutterBottom>
          {isLogin ? 'Login' : 'Create Account'}
        </Typography>
        
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        
        {isLogin && (
          <Box sx={{ mb: 3 }}>
            <Stack spacing={2}>
              <Button
                variant="outlined"
                fullWidth
                startIcon={<GoogleIcon />}
                onClick={() => handleOAuthLogin('google')}
                sx={{ py: 1.5 }}
              >
                Continue with Google
              </Button>
              <Button
                variant="outlined"
                fullWidth
                startIcon={<GitHubIcon />}
                onClick={() => handleOAuthLogin('github')}
                sx={{ py: 1.5 }}
              >
                Continue with GitHub
              </Button>
            </Stack>
            
            <Box sx={{ my: 2 }}>
              <Divider>
                <Typography variant="body2" color="textSecondary">
                  or
                </Typography>
              </Divider>
            </Box>
          </Box>
        )}
        
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 1 }}>
          {!isLogin && (
            <Stack spacing={2} sx={{ mb: 2 }}>
              <TextField
                fullWidth
                label="First Name"
                error={!!errors.firstName}
                helperText={errors.firstName?.message}
                {...registerField('firstName', {
                  required: 'First name is required',
                })}
              />
              
              <TextField
                fullWidth
                label="Last Name"
                error={!!errors.lastName}
                helperText={errors.lastName?.message}
                {...registerField('lastName', {
                  required: 'Last name is required',
                })}
              />
            </Stack>
          )}

          <Stack spacing={2}>
            <TextField
              fullWidth
              label="Email"
              type="email"
              error={!!errors.email}
              helperText={errors.email?.message}
              {...registerField('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              error={!!errors.password}
              helperText={errors.password?.message}
              {...registerField('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
            />

            {!isLogin && (
              <TextField
                fullWidth
                label="Confirm Password"
                type="password"
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword?.message}
                {...registerField('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: (value) =>
                    value === password || 'Passwords do not match',
                })}
              />
            )}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{ mt: 3, mb: 2, py: 1.5 }}
            >
              {loading ? 'Please wait...' : isLogin ? 'Login' : 'Create Account'}
            </Button>
          </Stack>
        </Box>

        <Typography align="center" sx={{ mt: 2 }}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <Button
            variant="text"
            onClick={toggleMode}
            sx={{ textTransform: 'none' }}
          >
            {isLogin ? 'Sign up' : 'Login'}
          </Button>
        </Typography>
      </Paper>
    </Container>
  );
};

export default AuthForm;
