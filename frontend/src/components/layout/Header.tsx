import React from 'react';
import styled from 'styled-components';
import { useAuth } from '../../hooks/useAuth';

const HeaderContainer = styled.header`
  background-color: #343a40;
  color: white;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const Logo = styled.h1`
  margin: 0;
  font-size: 1.5rem;
  font-weight: bold;
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const NavLink = styled.button`
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  text-decoration: none;
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const WelcomeText = styled.span`
  font-weight: 500;
`;

const LogoutButton = styled.button`
  background-color: #dc3545;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  
  &:hover {
    background-color: #c82333;
  }
`;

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
      <HeaderContainer>
        <Logo>E-Commerce Store</Logo>
        <Nav>
          <NavLink onClick={() => onNavigate('auth')}>
            Login / Register
          </NavLink>
        </Nav>
      </HeaderContainer>
    );
  }

  return (
    <HeaderContainer>
      <Logo>E-Commerce Store</Logo>
      <Nav>
        <NavLink 
          onClick={() => onNavigate('products')}
          style={{ 
            backgroundColor: currentPage === 'products' ? 'rgba(255, 255, 255, 0.2)' : 'transparent' 
          }}
        >
          Products
        </NavLink>
        {user.role === 'ADMIN' && (
          <NavLink 
            onClick={() => onNavigate('admin')}
            style={{ 
              backgroundColor: currentPage === 'admin' ? 'rgba(255, 255, 255, 0.2)' : 'transparent' 
            }}
          >
            Admin
          </NavLink>
        )}
        <UserInfo>
          <WelcomeText>Welcome, {user.firstName}!</WelcomeText>
          <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
        </UserInfo>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;
