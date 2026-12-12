# Northstar Job Board

A responsive React job board demo with role search, category and location filters, sorting, saved jobs, job details, an application form, an employer post form, and candidate/employer dashboard views.

## Run locally

```sh
cd "job board"
npm install
npm run dev
```

The Vite app opens at `http://localhost:5173`. Its interactive demo data and profile state are stored in the browser's local storage. Use `npm run server` to start the separate Node.js API on port 3001; it persists posted jobs and application records in SQLite under `job board/data/`.

The API currently exposes `GET /api/health`, `GET /api/jobs`, `POST /api/jobs`, and `POST /api/jobs/:id/applications`. Application records accept a resume filename, while the front-end file picker is a local demo control; uploads, authentication, and outbound email delivery need a production service and are not wired up in this assignment demo.

## Static hosting

The frontend can be built with `npm run build` and deployed from `dist/` to GitHub Pages or another static host. The Node API needs a separate Node-capable host with persistent storage for live shared data; GitHub Pages serves only the frontend.

