# Task Manager App

## Backend Setup

1. `cd backend`
2. `npm install`
3. `npm start` (runs on port **4000**)

## Frontend Setup

1. `cd frontend`
2. `npm install`
3. `npm start` (runs on port **3000**)

---

## API Endpoints

* `GET /api/tasks` – get all tasks
* `POST /api/tasks` – create new task
* `PUT /api/tasks/:id` – update task
* `DELETE /api/tasks/:id` – delete task
* `PATCH /api/tasks/:id/toggle` – toggle task completion

The backend keeps all data in-memory (no database).
Two example tasks are preloaded when the server starts.

---

## Assumptions & Design Decisions

* The assignment required React + Express + Node, so I kept the stack minimal.
* Used regular CSS only.
* Implemented an endless animated carousel manually, without any library.
* Used fetch API directly.
* Backend stores tasks in memory and resets on restart.
* Each task includes: title, description, priority, completed, and createdAt.

---

## Time Spent

I started from the backend and built the main CRUD routes with validation. That part took about an hour. After that, I moved to the frontend and focused on the logic, the connection with the backend, and getting the carousel working properly, which was around two hours in total. Styling the carousel animation took 45 minutes, and around 45 for testing and fixing small bugs.
Altogether, it took me around 3 and a half hours from start to finish.

---

## Screenshots

![App Screenshot](assets/screenshot1.png)
![App Screenshot](assets/screenshot2.png)