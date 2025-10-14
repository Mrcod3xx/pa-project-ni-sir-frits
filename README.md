# NestJS Authentication with CRUD Operations

A complete NestJS application with JWT authentication and CRUD operations for user management, using MySQL database.

## Features

- ✅ User Registration & Login with JWT Authentication
- ✅ Password Hashing with bcrypt
- ✅ Complete CRUD Operations for Users
- ✅ Protected Routes with JWT Guards
- ✅ MySQL Database Integration
- ✅ Input Validation with class-validator
- ✅ TypeScript Support
- ✅ RESTful API Design

## Tech Stack

- **Framework**: NestJS 10
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **Validation**: class-validator & class-transformer
- **Language**: TypeScript

## Project Structure

```
src/
├── auth/
│   ├── auth.controller.ts      # Authentication endpoints (register, login)
│   ├── auth.service.ts         # Authentication business logic
│   ├── auth.module.ts          # Auth module configuration
│   ├── jwt.strategy.ts         # JWT validation strategy
│   └── jwt-auth.guard.ts       # JWT guard for protected routes
├── users/
│   ├── users.controller.ts     # User CRUD endpoints
│   ├── users.service.ts        # User business logic
│   └── users.module.ts         # Users module configuration
├── database/
│   ├── database.service.ts     # Database connection service
│   └── database.module.ts      # Database module configuration
├── app.module.ts               # Root application module
├── app.controller.ts           # Root controller
└── main.ts                     # Application entry point
migrations/
└── scheme.sql                  # Database schema
```

## Installation

### 1. Clone or Download the Project

```bash
cd "pa project ni sir frits"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Copy `.env.example` to `.env` and update with your database credentials:

```bash
cp .env.example .env
```

Edit `.env`:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=nestjs_auth_db

JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRES_IN=1h

PORT=3000
```

### 4. Set Up MySQL Database

Run the SQL schema file to create the database and tables:

```bash
mysql -u root -p < migrations/scheme.sql
```

Or manually execute the SQL from `migrations/scheme.sql` in MySQL Workbench.

### 5. Run the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Public Endpoints (No Authentication Required)

#### Health Check
```http
GET /
GET /health
```

#### Register
```http
POST /auth/register
Content-Type: application/json

{
  "username": "newuser",
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response:**
```json
{
  "user": {
    "id": 1,
    "username": "newuser",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "createdAt": "2025-10-14T10:30:00.000Z",
    "updatedAt": "2025-10-14T10:30:00.000Z"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "User registered successfully"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "username": "newuser",
  "password": "password123"
}
```

**Response:**
```json
{
  "user": {
    "id": 1,
    "username": "newuser",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "createdAt": "2025-10-14T10:30:00.000Z",
    "updatedAt": "2025-10-14T10:30:00.000Z"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "Login successful"
}
```

### Protected Endpoints (Requires JWT Token)

Add the JWT token to the Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Get All Users
```http
GET /users
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
[
  {
    "id": 1,
    "username": "admin",
    "email": "admin@example.com",
    "firstName": "Admin",
    "lastName": "User",
    "createdAt": "2025-10-14T10:30:00.000Z",
    "updatedAt": "2025-10-14T10:30:00.000Z"
  }
]
```

#### Get Single User
```http
GET /users/1
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Create User
```http
POST /users
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "username": "anotheruser",
  "email": "another@example.com",
  "password": "password123",
  "firstName": "Jane",
  "lastName": "Smith"
}
```

#### Update User
```http
PUT /users/1
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "firstName": "Updated",
  "lastName": "Name"
}
```

#### Delete User
```http
DELETE /users/1
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "message": "User with ID 1 has been deleted"
}
```

## Testing with Postman/Thunder Client

### 1. Register a New User
- **Method**: POST
- **URL**: `http://localhost:3000/auth/register`
- **Body** (JSON):
  ```json
  {
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }
  ```

### 2. Login
- **Method**: POST
- **URL**: `http://localhost:3000/auth/login`
- **Body** (JSON):
  ```json
  {
    "username": "testuser",
    "password": "password123"
  }
  ```
- Copy the `accessToken` from the response

### 3. Access Protected Routes
- **Method**: GET
- **URL**: `http://localhost:3000/users`
- **Headers**:
  - Key: `Authorization`
  - Value: `Bearer YOUR_ACCESS_TOKEN`

## Default Sample Users

The database comes with 3 sample users (password: `password123`):

| Username    | Email              | Password     |
|-------------|-------------------|--------------|
| admin       | admin@example.com | password123  |
| john_doe    | john@example.com  | password123  |
| jane_smith  | jane@example.com | password123  |

## Error Handling

The API includes proper error handling:

- **400 Bad Request**: Invalid input data
- **401 Unauthorized**: Invalid credentials or missing/invalid JWT token
- **404 Not Found**: Resource not found
- **409 Conflict**: Duplicate username or email

## Validation Rules

### Registration/Create User
- `username`: Minimum 3 characters, required, unique
- `email`: Valid email format, required, unique
- `password`: Minimum 6 characters, required
- `firstName`: Optional
- `lastName`: Optional

### Login
- `username`: Required
- `password`: Required

## Security Features

- ✅ Passwords are hashed using bcrypt (salt rounds: 10)
- ✅ JWT tokens for authentication
- ✅ Protected routes using Guards
- ✅ Input validation and sanitization
- ✅ SQL injection prevention through parameterized queries

## Development

```bash
# Run in development mode with hot reload
npm run start:dev

# Build the project
npm run build

# Format code
npm run format

# Lint code
npm run lint
```

## Troubleshooting

### Database Connection Issues
1. Ensure MySQL is running
2. Verify database credentials in `.env`
3. Check if the database `nestjs_auth_db` exists
4. Ensure MySQL port (3306) is not blocked

### JWT Token Errors
1. Ensure you're including the token in the Authorization header
2. Check if the token has expired (default: 1 hour)
3. Verify JWT_SECRET matches in `.env`

### Module Not Found Errors
1. Run `npm install` to install all dependencies
2. Ensure all required packages are in `package.json`

## License

MIT

## Author

Built with ❤️ using NestJS
