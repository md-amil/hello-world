# NestJS Authentication System

A comprehensive authentication system built with NestJS, featuring JWT tokens, password hashing, and protected routes.

## Features

- ✅ User registration and login
- ✅ JWT token-based authentication
- ✅ Password hashing with bcryptjs
- ✅ Protected routes with guards
- ✅ Input validation with class-validator
- ✅ TypeORM database integration
- ✅ MySQL database support
- ✅ Environment configuration
- ✅ CORS enabled for frontend integration

## Prerequisites

- Node.js (v14 or higher)
- MySQL database
- npm or yarn

## Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Configure your database and environment variables in `.env`:
```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=password
DB_DATABASE=nestjs_auth

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h

# Application Configuration
PORT=3000
NODE_ENV=development
```

3. Create the MySQL database:
```sql
CREATE DATABASE nestjs_auth;
```

4. Start the application:
```bash
# Development
npm run start:dev

# Production
npm run start:prod
```

## API Endpoints

### Public Endpoints

- `GET /` - API information and available endpoints
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user

### Protected Endpoints (Require JWT token)

- `GET /auth/profile` - Get user profile
- `POST /auth/logout` - Logout user
- `GET /protected` - Example protected route

## Usage Examples

### Register a new user
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Access protected route
```bash
curl -X GET http://localhost:3000/auth/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Project Structure

```
src/
├── auth/                   # Authentication module
│   ├── dto/               # Data Transfer Objects
│   ├── strategies/        # Passport strategies
│   ├── auth.controller.ts # Auth endpoints
│   ├── auth.service.ts    # Auth business logic
│   └── auth.module.ts     # Auth module configuration
├── users/                 # Users module
│   ├── dto/              # User DTOs
│   ├── user.entity.ts    # User database entity
│   ├── users.service.ts  # User business logic
│   └── users.module.ts   # Users module configuration
├── common/               # Shared utilities
│   ├── decorators/       # Custom decorators
│   └── guards/          # Authentication guards
├── config/              # Configuration files
│   └── database.config.ts
├── app.controller.ts    # Main app controller
├── app.module.ts       # Main app module
└── main.ts            # Application entry point
```

## Security Features

- Passwords are hashed using bcryptjs with salt rounds
- JWT tokens for stateless authentication
- Input validation on all endpoints
- CORS configuration for cross-origin requests
- Environment-based configuration

## Development

```bash
# Start in development mode with hot reload
npm run start:dev

# Build the application
npm run build

# Run tests
npm run test
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_HOST` | Database host | localhost |
| `DB_PORT` | Database port | 3306 |
| `DB_USERNAME` | Database username | root |
| `DB_PASSWORD` | Database password | password |
| `DB_DATABASE` | Database name | nestjs_auth |
| `JWT_SECRET` | JWT signing secret | (required) |
| `JWT_EXPIRES_IN` | JWT expiration time | 24h |
| `PORT` | Application port | 3000 |
| `NODE_ENV` | Environment | development |

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request