# TaskFlow – MERN Task Management System

TaskFlow is a task management web application built using the MERN stack. It helps users organize tasks, track progress, set priorities, and manage due dates through a simple and responsive dashboard.

## Features

- Create new tasks
- View all tasks
- Edit existing tasks
- Delete tasks with confirmation
- Set task status: Pending, In Progress, Completed
- Set priority: Low, Medium, High
- Add task descriptions and due dates
- Search tasks by title
- Filter tasks by status
- Dashboard with task statistics
- Backend API integration
- Form validation and error handling
- Responsive user interface

## Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Tools**
- Visual Studio Code
- Postman
- Git and GitHub

## Project Structure

```text
task-management-system/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/dhage15/TaskFlow-MERN.git
cd TaskFlow-MERN
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

Start the backend server:

```bash
npm run dev
```

Backend runs at: `http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm install axios
npm run dev
```

Frontend runs at: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Validation and Error Handling

- Task title is required.
- Task title must contain at least 3 characters.
- Task title has a maximum length of 100 characters.
- Description has a maximum length of 500 characters.
- Status and priority use predefined values.
- API errors are handled in the frontend.

## Testing

The backend CRUD APIs were tested using Postman:

- GET – Retrieve tasks
- POST – Create a task
- PUT – Update a task
- DELETE – Delete a task

The frontend was also tested for task creation, editing, deletion, and dashboard updates.

## Future Improvements

- User authentication
- User-specific task management
- Task sorting
- Improved dashboard analytics

## Author

**Vaishnavi Anil Dhage**

GitHub: https://github.com/dhage15

## AI Tool Usage – Code0

Code0 was used during the development of the TaskFlow MERN application for planning and code review.

### Activity 1: Project Planning
- Used Code0 to prepare a frontend dashboard implementation plan.
- Reviewed the proposed scope, including task management features and API integration.
- The plan was saved for review.

### Activity 2: Initial Code Review
- Asked Code0 to review the existing MERN project.
- Identified improvements related to task validation, API error handling, frontend loading states, and CRUD operations.
- Reviewed the recommendations before applying changes.

### Activity 3: Updated Code Review
- Used Code0 to review the updated project changes.
- Checked task creation, update and delete validation, form submission handling, and frontend error handling.
- Used the review findings to identify further improvements.

### Developer Contribution
Code0 was used for planning and review. The developer manually implemented and tested the application changes, verified API responses using Postman, and maintained the GitHub repository.

**Note:** Code0 review activities did not automatically modify project files.