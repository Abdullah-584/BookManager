 
📚 Book Management System

A Full Stack Book Management System built using React.js, Node.js, Express.js, PostgreSQL, JWT Authentication, and Bootstrap. The application allows users to register, log in securely, and perform complete CRUD (Create, Read, Update, Delete) operations on books.

🚀 Features
🔐 Authentication
User Registration
User Login
Password Hashing using bcrypt
JWT Authentication
Protected Routes
Logout Functionality
📚 Book Management
Add New Book
View All Books
View Single Book
Update Book
Delete Book
Search Books
🎨 Frontend Features
React + Vite
React Router DOM
Axios API Integration
Bootstrap 5 UI
Responsive Design
Toast Notifications (Optional)
Protected Dashboard
🛠 Backend Features
Express.js REST API
MVC Architecture
PostgreSQL Database
JWT Authentication
Password Hashing
Middleware
Environment Variables
CORS Enabled
🏗 Tech Stack
Frontend
React.js
Vite
Bootstrap 5
Axios
React Router DOM
React Icons
Backend
Node.js
Express.js
PostgreSQL
bcryptjs
jsonwebtoken
cors
dotenv
Database
PostgreSQL
📂 Project Structure
BooksAPI/
│
├── frontend/
│   │
│   ├── src/
│   │   ├── api/
│   │   │     axios.js
│   │   │
│   │   ├── components/
│   │   │     Navbar.jsx
│   │   │     BookTable.jsx
│   │   │     AddBookForm.jsx
│   │   │     EditBookModal.jsx
│   │   │     ProtectedRoute.jsx
│   │   │
│   │   ├── pages/
│   │   │     Login.jsx
│   │   │     Register.jsx
│   │   │     Dashboard.jsx
│   │   │
│   │   ├── services/
│   │   │     authService.js
│   │   │     bookService.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend/
│   │
│   ├── config/
│   │     db.js
│   │
│   ├── controllers/
│   │     authController.js
│   │     bookController.js
│   │
│   ├── middleware/
│   │     authMiddleware.js
│   │
│   ├── models/
│   │     userModel.js
│   │     bookModel.js
│   │
│   ├── routes/
│   │     authRoutes.js
│   │     bookRoutes.js
│   │
│   ├── utils/
│   │
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── README.md
⚙️ Installation
Clone Repository
git clone https://github.com/yourusername/books-api.git

cd books-api
Backend Setup

Navigate to backend

cd backend

Install dependencies

npm install

Create .env

PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=booksdb

JWT_SECRET=mysecretkey

Start backend

node server.js

Server will run on

http://localhost:5000
Frontend Setup

Navigate to frontend

cd frontend

Install packages

npm install

Run React

npm run dev

Application will run on

http://localhost:5173
PostgreSQL Setup

Create Database

CREATE DATABASE booksdb;
Users Table
CREATE TABLE users (

    id SERIAL PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(100) UNIQUE NOT NULL,

    password TEXT NOT NULL

);
Books Table
CREATE TABLE books (

    id SERIAL PRIMARY KEY,

    title VARCHAR(255) NOT NULL,

    author VARCHAR(255) NOT NULL,

    tag VARCHAR(100) NOT NULL

);
API Endpoints
Authentication
Register
POST /auth/register

Body

{
    "name":"John",
    "email":"john@gmail.com",
    "password":"123456"
}
Login
POST /auth/login

Body

{
    "email":"john@gmail.com",
    "password":"123456"
}

Returns

{
    "message":"Login Successful",
    "token":"JWT_TOKEN"
}
Logout
POST /auth/logout
Books API
Get All Books
GET /books
Get Single Book
GET /books/:id
Create Book
POST /books

Body

{
    "title":"React",
    "author":"Max",
    "tag":"Frontend"
}
Update Book
PUT /books/:id

Body

{
    "title":"React JS",
    "author":"Max",
    "tag":"Programming"
}
Delete Book
DELETE /books/:id
Authentication Flow
User
   │
   ▼
Register
   │
   ▼
Password Hashing (bcrypt)
   │
   ▼
Save User in PostgreSQL
   │
   ▼
Login
   │
   ▼
Verify Password
   │
   ▼
Generate JWT Token
   │
   ▼
Store Token in LocalStorage
   │
   ▼
Access Protected Routes
Current Project Status
Backend
✅ PostgreSQL Connected
✅ MVC Architecture
✅ Authentication
✅ JWT
✅ Password Hashing
✅ CRUD APIs
✅ CORS Configured
✅ Protected APIs
Frontend
✅ Register Page
✅ Login Page
✅ Dashboard
✅ Navbar
✅ Add Book
✅ Edit Book
✅ Delete Book
✅ Search Books
✅ Protected Routes
✅ Axios Integration
Future Improvements
User-specific books (each user sees only their own books)
Pagination
Sorting
Book categories
Book cover image upload
Profile page
Dashboard analytics
Dark mode
Form validation
Unit and integration tests
Docker support
Deployment (Render/Netlify/Vercel)
Author

Muhammad Abdullah

Full Stack Web Developer
React.js | Node.js | Express.js | PostgreSQL
