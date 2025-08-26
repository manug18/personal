#!/bin/bash

# PostgreSQL Setup Script for E-commerce Application

echo "Setting up PostgreSQL for E-commerce Application..."

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "PostgreSQL is not installed. Installing PostgreSQL..."
    
    # Update package list
    sudo apt update
    
    # Install PostgreSQL
    sudo apt install postgresql postgresql-contrib -y
    
    # Start PostgreSQL service
    sudo systemctl start postgresql
    sudo systemctl enable postgresql
else
    echo "PostgreSQL is already installed."
fi

# Create database and user
echo "Creating database and user..."

sudo -u postgres psql << EOF
-- Create database
CREATE DATABASE ecommerce_db;

-- Create user
CREATE USER ecommerce_user WITH ENCRYPTED PASSWORD 'ecommerce_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE ecommerce_db TO ecommerce_user;

-- Connect to the database and grant schema privileges
\c ecommerce_db
GRANT ALL ON SCHEMA public TO ecommerce_user;

-- Exit
\q
EOF

echo "PostgreSQL setup completed!"
echo "Database: ecommerce_db"
echo "Username: ecommerce_user"
echo "Password: ecommerce_password"
echo "Host: localhost"
echo "Port: 5432"

echo ""
echo "To connect to the database manually:"
echo "psql -h localhost -p 5432 -U ecommerce_user -d ecommerce_db"
