# Doctor Tracker – Backend

Doctor Tracker Backend is a REST API built with Node.js, Express, TypeScript, and MongoDB. It handles admin authentication and provides APIs to manage doctors and patients. It also provides dashboard data for the frontend application.

## Live API

https://doctor-tracker-backend-ochre.vercel.app

## Demo Login Credentials

Use the following credentials to access the live application:

**Email:**

```text
admin@doctortracker.com
```

**Password:**

```text
Admin@12345
```

## Features

- Admin authentication and login
- JWT-based authentication
- Password hashing with bcrypt
- Doctor management (Create, Read, Update, Delete)
- Patient management (Create, Read, Update, Delete)
- Search, filtering, and pagination
- Dashboard statistics
- Protected API routes
- Request validation using Zod
- Error handling

## Technology Stack

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Zod
- dotenv
- CORS

## Setup Guide

### 1. Clone the repository

```bash
git clone https://github.com/mominulislamsharon/Doctor-Tracker-Backend.git
```

### 2. Go to the project folder

```bash
cd Doctor-Tracker-Backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create environment file

Create a `.env` file in the project root and configure the following variables:

```env
PORT=5000
DATABASE_URL=your_mongodb_connection_string
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
DEMO_ADMIN_EMAIL=your_demo_admin_email
DEMO_ADMIN_PASSWORD=your_demo_admin_password
JWT_SECRET=your_jwt_secret
```

Replace the example values with your own configuration.

**Important:** Never share your actual `.env` file or commit it to GitHub.

### 5. Run the development server

```bash
npm run dev
```

The backend server will run at:

http://localhost:5000

### 6. Build the project

```bash
npm run build
```

### 7. Start the production server

```bash
npm start
```

## Environment Variables

| Variable              | Description                            |
| --------------------- | -------------------------------------- |
| `PORT`                | Backend server port                    |
| `DATABASE_URL`        | MongoDB connection string              |
| `ADMIN_EMAIL`         | Admin email                            |
| `ADMIN_PASSWORD`      | Admin password                         |
| `DEMO_ADMIN_EMAIL`    | Demo admin email                       |
| `DEMO_ADMIN_PASSWORD` | Demo admin password                    |
| `JWT_SECRET`          | Secret key used for JWT authentication |

## System Architecture

The backend follows a modular structure using Express.js, TypeScript, and MongoDB.

- Express.js handles incoming HTTP requests.
- Routes define the API endpoints.
- Controllers handle requests and responses.
- Services contain the main application logic.
- Mongoose models communicate with MongoDB.
- Zod validates incoming data.
- JWT protects private routes.
- bcrypt is used to hash passwords.

The frontend communicates with this backend through REST API endpoints.

## Technical Decisions

### 1. JWT Authentication and Password Hashing

We used JWT for admin authentication and to protect private API routes. Passwords are hashed using bcrypt before storing them in the database. This helps protect user credentials and restrict access to authorized users.

### 2. Zod for Data Validation

We used Zod to validate incoming request data. It helps check required fields and data types before processing requests. This reduces invalid data and keeps the API more reliable.

## Live Links

- **Frontend:** https://doctor-tracker-frontend-mauve-theta.vercel.app
- **Backend API:** https://doctor-tracker-backend-ochre.vercel.app

## GitHub Repository

https://github.com/mominulislamsharon/Doctor-Tracker-Backend
