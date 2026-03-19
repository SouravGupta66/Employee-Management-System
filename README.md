# Employee Management System (EMS)

A full-stack employee task and work-log management app using React + Vite frontend and Node.js + Express + MongoDB backend.

## 🚀 Features

- Admin and Employee roles with separate dashboards
- User signup/login (email + password + role)
- Create and assign tasks
- Accept tasks, update status (accepted/completed/failed)
- Upload completion files for tasks
- Work logs for daily hours and comments
- Task summary and per-user task analytics

## 📁 Folder Structure

- `src/` - React front-end
  - `components/Auth` - login/signup forms
  - `components/dashboard` - admin and employee dashboards
  - `components/TaskList` - task status and actions
  - `components/others` - shared UI modals and header
- `server/` - backend server
  - `server.js` - Express app, routes, and MongoDB connection
  - `models/` - Mongoose models (`User`, `Task`, `WorkLog`)
  - `routes/` - REST endpoints (`auth`, `tasks`, `worklogs`)

## ⚙️ Requirements

- Node.js 18+ (or current LTS)
- MongoDB URI (local or Atlas)

## 🧭 Setup

1. Clone and install dependencies:

```bash
npm install
```

2. Add environment variables in a `.env` file at project root:

```env
MONGO_URI=<your-mongodb-connection-string>
NODE_ENV=development
```

3. Start the API server:

```bash
npm run start
```

4. In another terminal, start the frontend dev server:

```bash
npm run dev
```

5. Open `http://localhost:5173` (frontend) and backend runs on `http://localhost:3001`.

## 🧪 Scripts

- `npm run dev` — start Vite frontend
- `npm run build` — build production frontend
- `npm run preview` — preview built frontend
- `npm run lint` — run ESLint
- `npm run start` — run backend server with nodemon

## 🔌 API Endpoints

### Auth

- `POST /signup` (returns created user)
- `POST /login` (email + password)
- `POST /auth/signup` (alias route)
- `POST /auth/login`
- `GET /auth/users/employees` (list of employees)

### Tasks

- `POST /api/tasks` (create task)
- `PATCH /tasks/:taskId/accept` (accept task)
- `PATCH /tasks/:taskId/status` (set status)
- `POST /tasks/complete-with-file` (complete with file upload)
- `GET /tasks/user/:userId` (get tasks for user, auto-mark overdue failed)
- `GET /tasks/users/summary` (task summary per user)

### Worklogs

- `POST /worklogs` (create work log)
- `GET /worklogs/user/:userId` (get logs for user)

## 🧠 Development Notes

- The backend uses plain password storage currently; for production, hash passwords with bcrypt.
- Frontend is in React Router and calls backend REST endpoints.
- File uploads are served from `server/uploads`.

## 👍 Quick Start Demo Flow

1. Register an admin and an employee.
2. Admin creates a task and assigns to an employee.
3. Employee Accepts task, logs work, and marks complete.
4. Admin monitors task counts and completion.

---

