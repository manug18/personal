import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useAuth } from '../../hooks/useAuth';
import CreateProduct from './CreateProduct';
import { productsAPI } from '../../services/api';
import type { Product } from '../../types';

const AdminContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const AdminHeader = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  color: #333;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  color: #666;
  font-size: 1.1rem;
`;

const TabContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
  border-bottom: 2px solid #e1e5e9;
`;

const Tab = styled.button<{ active: boolean }>`
  padding: 1rem 2rem;
  background: none;
  border: none;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  color: ${props => props.active ? '#007bff' : '#666'};
  border-bottom: 2px solid ${props => props.active ? '#007bff' : 'transparent'};
  transition: all 0.3s ease;

  &:hover {
    color: #007bff;
  }
`;

const TabContent = styled.div`
  min-height: 400px;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

const ProductCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const ProductImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 1rem;
`;

const ProductName = styled.h3`
  color: #333;
  margin-bottom: 0.5rem;
`;

const ProductPrice = styled.p`
  color: #007bff;
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

const ProductInfo = styled.div`
  display: flex;
  justify-content: space-between;
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 1rem;
`;

const ProductActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const ActionButton = styled.button<{ variant?: 'edit' | 'delete' }>`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  ${props => props.variant === 'edit' && `
    background: #28a745;
    color: white;
    &:hover { background: #218838; }
  `}
  
  ${props => props.variant === 'delete' && `
    background: #dc3545;
    color: white;
    &:hover { background: #c82333; }
  `}
  
  ${props => !props.variant && `
    background: #007bff;
    color: white;
    &:hover { background: #0056b3; }
  `}
`;

const LoadingMessage = styled.div`
  text-align: center;
  padding: 2rem;
  font-size: 1.1rem;
  color: #666;
`;

const ErrorMessage = styled.div`
  text-align: center;
  padding: 2rem;
  color: #dc3545;
  background: #f8d7da;
  border-radius: 8px;
  margin: 1rem 0;
`;

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'create' | 'manage'>('create');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await productsAPI.getAllProducts();
      setProducts(data);
    } catch {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'manage') {
      fetchProducts();
    }
  }, [activeTab]);

  const handleDeleteProduct = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productsAPI.deleteProduct(id);
        setProducts(products.filter(p => p.id !== id));
      } catch {
        setError('Failed to delete product');
      }
    }
  };

  // Redirect if not admin
  if (user?.role !== 'ADMIN') {
    return (
      <AdminContainer>
        <AdminHeader>
          <Title>Access Denied</Title>
          <Subtitle>You need admin privileges to access this page.</Subtitle>
        </AdminHeader>
      </AdminContainer>
    );
  }

  return (
    <AdminContainer>
      <AdminHeader>
        <Title>Admin Dashboard</Title>
        <Subtitle>Welcome, {user.firstName}! Manage your e-commerce products.</Subtitle>
      </AdminHeader>

      <TabContainer>
        <Tab 
          active={activeTab === 'create'} 
          onClick={() => setActiveTab('create')}
        >
          Create Product
        </Tab>
        <Tab 
          active={activeTab === 'manage'} 
          onClick={() => setActiveTab('manage')}
        >
          Manage Products
        </Tab>
      </TabContainer>

      <TabContent>
        {activeTab === 'create' && <CreateProduct />}
        
        {activeTab === 'manage' && (
          <>
            {loading && <LoadingMessage>Loading products...</LoadingMessage>}
            
            {error && <ErrorMessage>{error}</ErrorMessage>}
            
            {!loading && !error && (
              <ProductsGrid>
                {products.map(product => (
                  <ProductCard key={product.id}>
                    <ProductImage 
                      src={product.imageUrl || 'https://via.placeholder.com/300x200'} 
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.src = 'https://via.placeholder.com/300x200';
                      }}
                    />
                    <ProductName>{product.name}</ProductName>
                    <ProductPrice>${product.price.toFixed(2)}</ProductPrice>
                    <ProductInfo>
                      <span>Stock: {product.stockQuantity}</span>
                      <span>{product.category}</span>
                    </ProductInfo>
                    <ProductInfo>
                      <span>Status: {product.active ? 'Active' : 'Inactive'}</span>
                      <span>ID: {product.id}</span>
                    </ProductInfo>
                    <ProductActions>
                      <ActionButton variant="edit">
                        Edit
                      </ActionButton>
                      <ActionButton 
                        variant="delete"
                        onClick={() => handleDeleteProduct(product.id)}
                      >
                        Delete
                      </ActionButton>
                    </ProductActions>
                  </ProductCard>
                ))}
              </ProductsGrid>
            )}
            
            {!loading && !error && products.length === 0 && (
              <LoadingMessage>No products found. Create your first product!</LoadingMessage>
            )}
          </>
        )}
      </TabContent>
    </AdminContainer>
  );
};

export default AdminDashboard;
