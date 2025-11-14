Mini Task Tracker Backend
A RESTful backend for managing tasks, authentication, and user data, built with Node.js, Express, MongoDB (via Mongoose), JWT-based authentication, and Redis caching.

Features
User authentication and registration with hashed passwords

JWT-based authorization for protected routes

CRUD operations for tasks (Create, Read, Update, Delete)

Redis caching for efficient task listing

Modular project structure (routes, models, utils, middleware)

Tech Stack
Runtime: Node.js

Web Framework: Express.js

Database: MongoDB (Mongoose)

Authentication: JWT (jsonwebtoken) + bcryptjs

Cache: Redis

Environment Config: dotenv

Getting Started
Prerequisites
Node.js (v18+ recommended)

MongoDB running locally or cloud URI

Redis server running locally or cloud URI

Installation
Clone the repository:

bash
git clone https://github.com/poornachand2001/Mini-Task-Tracker-backend.git
cd Mini-Task-Tracker-backend
Install dependencies:

bash
npm install
Create a .env file in the project root. Example contents:

text
PORT=4000
MONGO_URI=mongodb://localhost:27017/tasktracker
JWT_SECRET=your_jwt_secret
REDIS_URL=redis://localhost:6379
Start the development server:

bash
npm run dev
API Endpoints
Authentication
POST /api/auth/signup - Register new user

POST /api/auth/login - Login and get JWT

Tasks (Protected)
GET /api/tasks - List all tasks for the authenticated user (with caching)

POST /api/tasks - Create a new task

PUT /api/tasks/:id - Update an existing task

DELETE /api/tasks/:id - Delete a task

Project Structure
text
src/
  middleware/
    auth.js
  models/
    user.js
    task.js
  routes/
    auth.js
    tasks.js
  utils/
    jwt.js
    redisClient.js
  app.js
  server.js
.env
package.json
