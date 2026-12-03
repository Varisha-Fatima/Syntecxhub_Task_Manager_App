# Task Manager App

A full-stack Task Manager application developed as part of my **Syntecxhub Internship**. This application allows users to securely manage their daily tasks through an interactive dashboard.

## Features

- **User Authentication:** Secure registration and login using JWT authentication.
- **Create Tasks:** Add tasks with titles, descriptions, due dates, and status.
- **View Tasks:** Display all tasks in a personalized dashboard.
- **Edit Tasks:** Update task details whenever needed.
- **Delete Tasks:** Remove tasks that are no longer required.
- **Status Management:** Track tasks as Pending, In Progress, or Completed.
- **Dashboard Statistics:** View total, pending, and completed task counts.
- **Data Persistence:** Store user and task information in MongoDB.
- **Protected API Routes:** Ensure users can access only their own tasks.

## Technologies Used

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

```text
Task-Manager-App/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Varisha-Fatima/Syntecxhub_Task_Manager_App
cd Task-Manager-App
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |

### Tasks (JWT Authentication Required)

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get user's tasks |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Learning Outcomes

Through this project, I gained practical experience in:

- Building full-stack applications using React and Node.js.
- Developing RESTful APIs with Express.js.
- Integrating MongoDB using Mongoose.
- Implementing JWT-based authentication.
- Performing CRUD operations.
- Managing frontend and backend communication using Axios.

## Internship

**Organization:** Syntecxhub  
**Project:** Task Manager Application  
**Category:** Full-Stack Web Development

---

Developed with dedication as part of my learning journey in full-stack web development.
