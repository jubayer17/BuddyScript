# BuddyScript Backend Server (TypeScript)

Express.js + MongoDB + TypeScript backend for BuddyScript social media application.

## Setup Instructions

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the server directory:

```bash
cp .env.example .env
```

Then edit `.env` and add your MongoDB URI:

```
MONGODB_URI=your_mongodb_connection_string_here
PORT=5000
JWT_SECRET=your_random_secret_key_here
NODE_ENV=development
```

### 3. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Build TypeScript:**
```bash
npm run build
```

**Production mode:**
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication

#### Register User
- **POST** `/api/auth/register`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "jwt_token"
  }
  ```

#### Login User
- **POST** `/api/auth/login`
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "jwt_token"
  }
  ```

#### Get User Profile
- **GET** `/api/auth/me`
- **Headers:** `Authorization: Bearer <token>`
- **Response:**
  ```json
  {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "",
    "bio": ""
  }
  ```

## Project Structure

```
server/
├── src/
│   ├── config/
│   │   └── db.ts              # MongoDB connection
│   ├── controllers/
│   │   └── authController.ts  # Authentication logic
│   ├── middleware/
│   │   └── auth.ts            # JWT authentication middleware
│   ├── models/
│   │   └── User.ts            # User model with interfaces
│   ├── routes/
│   │   └── authRoutes.ts      # Authentication routes
│   ├── utils/
│   │   └── generateToken.ts   # JWT token generator
│   └── server.ts              # Main server file
├── dist/                      # Compiled JavaScript (generated)
├── .env.example               # Environment variables template
├── .gitignore
├── package.json
└── tsconfig.json              # TypeScript configuration
```

## Technologies Used

- **TypeScript** - Type-safe JavaScript
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables
- **ts-node-dev** - Development server with auto-reload

## TypeScript Features

- Full type safety
- Interface definitions for models
- Type-safe request/response handlers
- Proper error handling with types
- IntelliSense support in IDEs
