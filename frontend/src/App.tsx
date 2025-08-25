import React, { useState } from 'react';
import { Box, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';
import Header from './components/layout/Header';
import AuthForm from './components/auth/AuthForm';
import ProductList from './components/products/ProductList';
import AdminDashboard from './components/admin/AdminDashboard';

const theme = createTheme({
  palette: {
    primary: {
      main: '#007bff',
    },
    secondary: {
      main: '#6c757d',
    },
    success: {
      main: '#28a745',
    },
    error: {
      main: '#dc3545',
    },
    background: {
      default: '#f8f9fa',
    },
  },
});

type Page = 'auth' | 'products' | 'admin';

const AppContent: React.FC = () => {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('products');

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  // If user is not authenticated, show auth form
  if (!user) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <Header onNavigate={handleNavigate} currentPage={currentPage} />
        <Box
          component="main"
          sx={{
            minHeight: 'calc(100vh - 80px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <AuthForm />
        </Box>
      </Box>
    );
  }

  // Render content based on current page
  const renderContent = () => {
    switch (currentPage) {
      case 'products':
        return <ProductList />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <ProductList />;
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header onNavigate={handleNavigate} currentPage={currentPage} />
      {renderContent()}
    </Box>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
