import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  Container,
} from '@mui/material';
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

  return (
    <Container maxWidth="sm">
      <Paper 
        elevation={3} 
        sx={{ 
          p: 4, 
          mt: 4, 
          borderRadius: 2,
          maxWidth: 400,
          mx: 'auto'
        }}
      >
        <Typography variant="h4" component="h2" align="center" gutterBottom>
          {isLogin ? 'Login' : 'Create Account'}
        </Typography>
        
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {!isLogin && (
            <>
              <TextField
                fullWidth
                id="firstName"
                label="First Name"
                variant="outlined"
                {...registerField('firstName', {
                  required: 'First name is required',
                })}
                error={!!errors.firstName}
                helperText={errors.firstName?.message}
              />

              <TextField
                fullWidth
                id="lastName"
                label="Last Name"
                variant="outlined"
                {...registerField('lastName', {
                  required: 'Last name is required',
                })}
                error={!!errors.lastName}
                helperText={errors.lastName?.message}
              />
            </>
          )}

          <TextField
            fullWidth
            id="email"
            label="Email"
            type="email"
            variant="outlined"
            {...registerField('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
              },
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            fullWidth
            id="password"
            label="Password"
            type="password"
            variant="outlined"
            {...registerField('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
            })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          {!isLogin && (
            <TextField
              fullWidth
              id="confirmPassword"
              label="Confirm Password"
              type="password"
              variant="outlined"
              {...registerField('confirmPassword', {
                required: 'Please confirm your password',
                validate: (value) =>
                  value === password || 'Passwords do not match',
              })}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
            />
          )}

          <Button 
            type="submit" 
            fullWidth
            variant="contained"
            disabled={loading}
            sx={{ 
              mt: 2,
              py: 1.5,
              fontSize: '1rem'
            }}
          >
            {loading ? 'Please wait...' : isLogin ? 'Login' : 'Create Account'}
          </Button>
        </Box>

        <Typography align="center" sx={{ mt: 2, color: 'text.secondary' }}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <Button 
            variant="text" 
            onClick={toggleMode}
            sx={{ 
              textDecoration: 'underline',
              minWidth: 'auto',
              p: 0,
              fontSize: 'inherit'
            }}
          >
            {isLogin ? 'Sign up' : 'Login'}
          </Button>
        </Typography>
      </Paper>
    </Container>
  );
};

export default AuthForm;
