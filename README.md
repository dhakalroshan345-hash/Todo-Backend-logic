
# To-Do List REST API

A RESTful API for managing tasks using Node.js, Express.js,
MongoDB, and Mongoose.

## Features

- Create, retrieve, update, and delete tasks.
- Filter tasks by completion status.
- Paginated task retrieval.
- Request validation using Zod.
- Centralized error handling.
- Secure environment configuration.
- Automatic creation and update timestamps.

## Technologies

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Zod
- Helmet
- Morgan
- Postman

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd todo-api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

## Run the application

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/tasks | Create task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get one task |
| PATCH | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Query Parameters

Filter completed tasks:

`GET /api/tasks?completed=true`

Filter pending tasks:

`GET /api/tasks?completed=false`

Pagination:

`GET /api/tasks?page=1&limit=10`

## Health Check

`GET /api/health`


