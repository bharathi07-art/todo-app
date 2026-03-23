# Taskly — Full Stack Todo App

A full stack todo application built with React, Node.js, Express, and MongoDB.

## Tech Stack

**Frontend:**
- React.js
- React Router
- Axios
- Context API

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

## Features
- User registration and login
- JWT authentication
- Create, read, update, delete tasks
- Filter tasks by status and priority
- Search and sort tasks
- Responsive design

## Setup Instructions

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Fill in your .env values
node server.js
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Create `.env` file in backend folder:
```
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
