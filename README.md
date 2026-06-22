# Task 6: Database Integration and User Authentication

## 🚀 Objective

Integrate a MongoDB database and implement user authentication with JWT for secure data handling.

---

## 📌 Features

- User Registration
- User Login
- Password Hashing using bcrypt
- JWT Authentication
- Protected API Routes
- MongoDB Database Integration
- Student Data Management
- RESTful API Architecture

---

## 🛠 Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcryptjs
- dotenv
- CORS

---

## 📂 Project Structure

```
Task6
│
├── app.js
├── package.json
├── .env
│
├── models
│   ├── User.js
│   └── Student.js
│
├── routes
│   ├── authRoutes.js
│   └── studentRoutes.js
│
├── middleware
│   └── authMiddleware.js
│
└── node_modules
```

---

## ⚙ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/task6.git
```

### Navigate to Project

```bash
cd task6
```

### Install Dependencies

```bash
npm install
```

### Start MongoDB

```bash
mongod
```

### Run Server

```bash
node app.js
```

---

## Environment Variables

Create a `.env` file:

```env
PORT=4000

MONGO_URI=mongodb://127.0.0.1:27017/task6

JWT_SECRET=mysecretkey
```

---

## API Endpoints

### Home Route

```
GET /
```

Response:

```
Task 6 API is running successfully 🚀
```

---

### Register User

```
POST /api/auth/register
```

Body:

```json
{
  "username": "Rahul",
  "email": "rahul@gmail.com",
  "password": "123456"
}
```

Response:

```json
{
  "message": "User registered successfully"
}
```

---

### Login User

```
POST /api/auth/login
```

Body:

```json
{
  "email": "rahul@gmail.com",
  "password": "123456"
}
```

Response:

```json
{
  "token": "JWT_TOKEN"
}
```

---

### Get All Students

```
GET /api/students
```

Protected Route:

```
Authorization: Bearer JWT_TOKEN
```

---

### Add Student

```
POST /api/students
```

Body:

```json
{
  "name": "Rahul",
  "course": "B.Tech",
  "age": 21
}
```

---

## Results

✔ Successfully integrated MongoDB database.

✔ Implemented user registration and login.

✔ Secured passwords using bcrypt.

✔ Implemented JWT-based authentication.

✔ Protected API endpoints with authorization middleware.

---

## Conclusion

This project demonstrates secure user authentication and database integration using Node.js, Express.js, MongoDB, and JWT.

---

## 👨‍💻 Author

**Konchada Rahul**

B.Tech Student | Web Developer | Node.js Enthusiast
