# Taskly - Task Management App

A clean, focused task manager to help you stay organized and productive. Built with the MERN stack.

## Features

- User authentication (JWT-based)
- Create, read, update, delete tasks
- Task priorities (low, medium, high)
- Task statuses (pending, in-progress, completed)
- Due dates with overdue indicators
- Search and filter tasks
- Responsive design for all devices
- Accessibility-first approach

## Tech Stack

**Frontend:**
- React 19
- React Router DOM
- Vite
- Axios

**Backend:**
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Helmet, Rate Limiting, Mongo Sanitize

## Project Structure

```
To Do/
  backend/     - Express API server
  frontend/    - React Vite app
```

## Quick Start

### Prerequisites
- Node.js >= 18
- MongoDB database (local or Atlas)

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd "To Do"
```

### 2. Backend Setup

```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

npm run dev        # Development with nodemon
npm start          # Production
```

### 3. Frontend Setup

```bash
cd frontend
npm install

# Create .env file
cp .env.example .env
# Edit .env if your backend runs on a different port

npm run dev        # Development server
npm run build      # Production build
```

## Environment Variables

### Backend (.env)
| Variable | Description |
|----------|-------------|
| PORT | Server port (default: 5000) |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret key for JWT tokens |
| CLIENT_URL | Frontend URL for CORS |
| NODE_ENV | environment mode |

### Frontend (.env)
| Variable | Description |
|----------|-------------|
| VITE_API_URL | Backend API base URL |

## Deployment

### Option 1: Render (Recommended for Full Stack)
1. Create a Web Service on Render
2. Connect your GitHub repo
3. Set root directory to `backend`
4. Add environment variables
5. Build command: `cd ../frontend && npm install && npm run build`
6. Start command: `npm start`

### Option 2: Separate Deployment
- **Frontend:** Deploy `frontend/dist` to Vercel or Netlify
- **Backend:** Deploy `backend` to Render, Railway, or Heroku

### Option 3: Single Server (Production)
The backend is configured to serve static files from `frontend/dist` in production:
```bash
cd frontend && npm run build
cd backend && npm start
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create task |
| GET | /api/tasks/:id | Get single task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Security Features

- Helmet.js for security headers
- Rate limiting (100 requests per 15 min)
- MongoDB injection sanitization
- Input validation and sanitization
- Password hashing with bcrypt (salt rounds: 12)
- JWT tokens with 30-day expiry
- CORS configured for specific origin

## License

ISC
