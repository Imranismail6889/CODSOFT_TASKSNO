# Orbit Project Management

Orbit is a responsive project workspace built with React, Node.js, and SQLite. Create projects, assign tasks, set deadlines, update task status, and follow progress. The animated workspace assistant answers questions about open tasks and progress.

## Run locally

Use Node.js 22.13 or newer.

```sh
cd "project managment"
npm install
npm run dev
```

Open http://localhost:5173/. The development command starts Vite and the Node API on port 3001. The API stores the workspace in `server/projects.db` using Node's built-in SQLite module. Stop both processes with Ctrl+C.

The client also keeps a browser copy of the workspace. The local API saves a workspace snapshot, so simultaneous edits can overwrite one another. This mode is intended for a local demo.

## GitHub Pages

The repository workflow builds the frontend and publishes it at https://imranismail6889.github.io/CODSOFT_TASKSNO/project%20managment/ . GitHub Pages uses browser storage for the interactive demo. The Node API requires a Node host with persistent storage and a proxy for `/api`.
