# NestJS Learning API

A progressive REST API built with NestJS framework as a learning project. This application implements a role-based access control (RBAC) system with users, roles, permissions, and games management, featuring advanced concepts like custom logging, encryption interceptors, and validation pipes.

## Table of Contents

- [Features](#features)
- [Technical Stack](#technical-stack)
- [Architecture Overview](#architecture-overview)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [API Modules](#api-modules)
- [Advanced Features](#advanced-features)
- [Development](#development)

## Features

- **Role-Based Access Control (RBAC)**: Complete user management with roles and permissions
- **User Management**: CRUD operations for users with profile information
- **Games Module**: Game entities linked to users
- **Custom Logger**: Structured logging system for application monitoring
- **Encryption Interceptor**: Request/response encryption using AES-256-CBC
- **Validation Pipes**: Automatic DTO validation using class-validator
- **Database Support**: TypeORM integration with support for multiple databases (MySQL, PostgreSQL, SQLite, MariaDB, MongoDB, Oracle)

## Technical Stack

- **Framework**: NestJS 11.x
- **Language**: TypeScript 5.x
- **ORM**: TypeORM 0.3.x
- **Database**: MySQL/PostgreSQL (configurable)
- **Validation**: class-validator & class-transformer
- **Configuration**: @nestjs/config (dotenv)
- **Node.js**: 18+ recommended

## Architecture Overview

The application follows NestJS modular architecture with the following structure:

```
src/
├── app.module.ts           # Root module
├── main.ts                 # Application entry point
├── common/                 # Shared utilities
│   ├── interceptors/       # Custom interceptors (crypto)
│   ├── logger/             # Custom logging service
│   └── exceptions/         # Custom exception filters
├── users/                  # User management module
├── roles/                  # Roles module
├── permissions/            # Permissions module
├── role-permission/        # Role-Permission relationships
└── games/                  # Games module
```

### Key Design Patterns

- **Module Pattern**: Each feature is encapsulated in its own module
- **Repository Pattern**: TypeORM repositories for data access
- **DTO Pattern**: Data Transfer Objects for request/response validation
- **Interceptor Pattern**: Cross-cutting concerns like encryption and logging
- **Dependency Injection**: NestJS built-in DI container

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MySQL or PostgreSQL database server

### Installation

1. Clone the repository:

```bash
git clone https://github.com/AlejandroTorres05/nest-user-management-api
cd nest-user-management-api
```

2. Install dependencies:

```bash
npm install
```

3. Create environment configuration file:

```bash
cp .env.example .env
```

If `.env.example` doesn't exist, create a `.env` file with the following content:

```env
# Database Configuration
DB_TYPE=mysql
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_DATABASE=nestjs_learning
DB_SYNCHRONIZE=true

# Application
PORT=3000
```

4. Ensure your database server is running and create the database:

```bash
# For MySQL
mysql -u root -p
CREATE DATABASE nestjs_learning;
```

5. Run the application:

```bash
# Development mode with hot-reload
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The API will be available at `http://localhost:3000`

## Configuration

The application uses environment variables for configuration. Key settings include:

| Variable         | Description       | Default     | Options                                                       |
| ---------------- | ----------------- | ----------- | ------------------------------------------------------------- |
| `DB_TYPE`        | Database type     | `mysql`     | `mysql`, `postgres`, `sqlite`, `mariadb`, `mongodb`, `oracle` |
| `DB_HOST`        | Database host     | `localhost` | Any valid hostname                                            |
| `DB_PORT`        | Database port     | `3306`      | Valid port number                                             |
| `DB_USERNAME`    | Database username | `root`      | Database user                                                 |
| `DB_PASSWORD`    | Database password | `root`      | Database password                                             |
| `DB_DATABASE`    | Database name     | `test`      | Database name                                                 |
| `DB_SYNCHRONIZE` | Auto-sync schema  | `true`      | `true` or `false` (set to `false` in production)              |
| `PORT`           | Application port  | `3000`      | Valid port number                                             |

## API Modules

### Users Module

Manages user accounts with profile information and authentication data.

**Entity Structure:**

- `id`: Auto-generated primary key
- `username`: Unique username
- `email`: Unique email address
- `passwordHash`: Hashed password
- `bio`: User biography (optional)
- `createdAt`: Account creation timestamp
- `role`: Associated role (ManyToOne relationship)
- `games`: User's games (OneToMany relationship)

### Roles Module

Defines user roles in the system (e.g., Admin, User, Moderator).

### Permissions Module

Granular permissions that can be assigned to roles.

### Role-Permission Module

Manages the many-to-many relationship between roles and permissions.

### Games Module

Manages game entities associated with users.

## Advanced Features

### Custom Logger

The application implements a custom logger service that provides structured logging throughout the application:

```typescript
// Located in src/common/logger/logger.service.ts
// Provides contextual logging with timestamps
```

**Usage**: Automatically integrated at the global level in `main.ts`

### Crypto Interceptor

The `CryptoInterceptor` provides automatic encryption/decryption of request and response data using AES-256-CBC encryption.

**How it works:**

- **Incoming requests**: If the request body contains an `encrypted` property, it automatically decrypts the content
- **Outgoing responses**: All responses are automatically encrypted and wrapped in an `{ encrypted: "..." }` structure

**Configuration:**

- Algorithm: AES-256-CBC
- Key: 32-byte secret key (configure in production)
- IV: 16-byte initialization vector (configure in production)

**Security Note**: The current implementation uses hardcoded keys for development. In production, these should be stored in environment variables.

### Validation Pipes

Global validation pipes are configured to automatically validate all DTOs using class-validator decorators:

```typescript
// Automatically validates incoming requests
app.useGlobalPipes(new ValidationPipe());
```

This ensures that all data entering the system meets the defined validation rules in DTOs.

## Development

### Available Scripts

```bash
# Development
npm run start:dev      # Start with hot-reload
npm run start:debug    # Start in debug mode

# Building
npm run build          # Compile TypeScript

# Testing
npm run test           # Run unit tests
npm run test:watch     # Run tests in watch mode
npm run test:cov       # Generate coverage report
npm run test:e2e       # Run end-to-end tests

# Code Quality
npm run lint           # Lint and fix code
npm run format         # Format code with Prettier
```

### Adding New Modules

To create a new module using NestJS CLI:

```bash
nest generate module <module-name>
nest generate controller <module-name>
nest generate service <module-name>
```

### Database Migrations

Currently, the application uses `synchronize: true` for automatic schema synchronization. For production:

1. Set `DB_SYNCHRONIZE=false` in `.env`
2. Implement TypeORM migrations:

```bash
npm run typeorm migration:generate -- -n MigrationName
npm run typeorm migration:run
```

## Project Status

This is an active learning project where new features and concepts are continuously added. Each commit typically introduces new NestJS concepts, patterns, or features.

### Recent Additions

- Custom crypto interceptor for request/response encryption
- Global validation pipes
- Structured logging system
- Role-based access control architecture

## License

UNLICENSED - This is a learning project.

## Notes

- The application uses TypeORM's `synchronize` feature in development, which automatically updates the database schema. Disable this in production.
- Encryption keys in the crypto interceptor are hardcoded for development purposes. Replace with environment variables for production use.
- The project structure follows NestJS best practices and is designed to be extended with additional features.
