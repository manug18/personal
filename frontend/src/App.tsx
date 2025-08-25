import React, { useState } from 'react';
import styled from 'styled-components';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';
import Header from './components/layout/Header';
import AuthForm from './components/auth/AuthForm';
import ProductList from './components/products/ProductList';
import AdminDashboard from './components/admin/AdminDashboard';

const AppContainer = styled.div`
  min-height: 100vh;
  background-color: #f8f9fa;
`;

const MainContent = styled.main`
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
`;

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
      <AppContainer>
        <Header onNavigate={handleNavigate} currentPage={currentPage} />
        <MainContent>
          <AuthForm />
        </MainContent>
      </AppContainer>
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
    <AppContainer>
      <Header onNavigate={handleNavigate} currentPage={currentPage} />
      {renderContent()}
    </AppContainer>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
