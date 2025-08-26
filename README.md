# E-commerce Application with OAuth2 Authentication

A full-stack e-commerce application built with React TypeScript frontend and Spring Boot backend, featuring PostgreSQL database and OAuth2 authentication.

## 🚀 Features

- **Authentication**: Local login/register + OAuth2 (Google, GitHub)
- **Database**: PostgreSQL (production-ready)
- **Admin Panel**: Product management for administrators
- **Product Catalog**: Browse and search products
- **JWT Security**: Secure API endpoints
- **Responsive Design**: Works on desktop and mobile

## 🛠️ Tech Stack

### Backend
- **Spring Boot 2.7.18** (Java 8 compatible)
- **Spring Security** with OAuth2
- **Spring Data JPA** with PostgreSQL
- **JWT Authentication** (JJWT library)
- **Maven** for dependency management

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **Styled Components** for styling
- **React Hook Form** for form validation
- **Axios** for API calls

## 🔧 Setup Instructions

### 1. Prerequisites

- Java 8 or higher
- Node.js and npm
- PostgreSQL
- Git

### 2. Database Setup

Run the PostgreSQL setup script:

```bash
chmod +x setup-postgresql.sh
./setup-postgresql.sh
```

This will:
- Install PostgreSQL (if not already installed)
- Create database `ecommerce_db`
- Create user `ecommerce_user` with password `ecommerce_password`

### 3. OAuth2 Setup

#### Google OAuth2:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Create OAuth2 credentials
5. Add authorized redirect URI: `http://localhost:8080/login/oauth2/code/google`

#### GitHub OAuth2:
1. Go to GitHub Settings > Developer settings > OAuth Apps
2. Create a new OAuth App
3. Set Authorization callback URL: `http://localhost:8080/login/oauth2/code/github`

### 4. Environment Configuration

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Update the `.env` file with your OAuth credentials:

```env
# Google OAuth2
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# GitHub OAuth2
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
```

### 5. Backend Setup

```bash
cd backend

# Set environment variables (or add to your IDE)
export GOOGLE_CLIENT_ID=your-google-client-id
export GOOGLE_CLIENT_SECRET=your-google-client-secret
export GITHUB_CLIENT_ID=your-github-client-id
export GITHUB_CLIENT_SECRET=your-github-client-secret

# Start the backend
mvn spring-boot:run
```

The backend will be available at `http://localhost:8080`

### 6. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 🔐 Test Accounts

### Local Authentication:
- **Admin**: `admin@example.com` / `admin123`
- **User**: `user@example.com` / `user123`

### OAuth2 Authentication:
- Use your Google or GitHub account
- First-time users will be automatically registered

## 📚 API Endpoints

### Authentication
- `POST /api/auth/login` - Local login
- `POST /api/auth/register` - Local registration
- `GET /oauth2/authorize/google` - Google OAuth2 login
- `GET /oauth2/authorize/github` - GitHub OAuth2 login

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/{id}` - Update product (Admin only)
- `DELETE /api/products/{id}` - Delete product (Admin only)

### Admin
- `GET /api/admin/users` - Get all users (Admin only)

## 🔧 Development

### Running with Different Profiles

You can switch back to H2 for development by commenting out PostgreSQL configuration in `application.properties`:

```properties
# PostgreSQL (Production)
# spring.datasource.url=jdbc:postgresql://localhost:5432/ecommerce_db
# ...

# H2 (Development)
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driverClassName=org.h2.Driver
spring.h2.console.enabled=true
```

### Database Migration

The application uses `spring.jpa.hibernate.ddl-auto=update` which automatically creates/updates tables. For production, consider using Flyway or Liquibase for database migrations.

## 🐳 Docker Support (Future Enhancement)

The application is ready for containerization. You can add Docker support by creating:
- `Dockerfile` for backend
- `Dockerfile` for frontend
- `docker-compose.yml` for full stack deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues:

1. **Database Connection Error**:
   - Ensure PostgreSQL is running
   - Check database credentials in `application.properties`

2. **OAuth2 Login Not Working**:
   - Verify OAuth2 credentials are set correctly
   - Check redirect URIs match exactly

3. **CORS Issues**:
   - Ensure frontend URL is in `cors.allowed-origins`
   - Check that both servers are running on correct ports

4. **JWT Token Issues**:
   - Ensure JWT secret is at least 256 bits
   - Check token expiration settings

For more help, please open an issue on GitHub.
