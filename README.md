# Book Management System

A simple CRUD application built with React frontend and Node.js/Express backend with MySQL database using Sequelize ORM.

## Directory Structure

```
bookmanagement/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── bookController.js
│   ├── models/
│   │   ├── Book.js
│   │   └── index.js
│   ├── routes/
│   │   └── bookRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Create/
│   │   │   ├── Delete/
│   │   │   ├── Home/
│   │   │   └── Update/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── public/
└── README.md
```

## Setup Instructions

### 1. Create Database and Table

Connect to MySQL and run:

```sql
CREATE DATABASE book_db;

USE book_db;

CREATE TABLE books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL
);
```

### 2. Environment Configuration

Create a `.env` file in the `backend` directory with the following content:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=harish
DB_NAME=book_db
DB_SOCKET_PATH=/tmp/mysql.sock

# Server Configuration
SERVER_PORT=3001
```

### 3. Install Dependencies

```bash
# Backend dependencies
cd backend
npm install

# Frontend dependencies
cd ../frontend
npm install
```

### 4. Start the Application

#### Start Backend Server (Terminal 1)
```bash
cd backend
npm start
```

#### Start Frontend (Terminal 2)
```bash
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## API Endpoints

- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get book by ID
- `POST /api/books` - Create new book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book
