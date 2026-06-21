# LaunchPad Full-Stack App

**GitHub description:** A polished full-stack project tracker with an Express API, static SPA, Dockerfile, and clean repo structure.

This is the expert-level repo in the set. It combines a small backend API, browser UI, file-backed persistence, environment configuration, and container setup.

## Features

- Express API serving JSON and static assets
- Project tracker SPA with create, status update, and delete actions
- File-backed persistence for local development
- Dockerfile for containerized deployment
- Clean public repo structure with `.env.example`

## Tech Stack

- Node.js
- Express
- Vanilla JavaScript SPA
- Docker

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:4500`.

## Production Start

```bash
npm start
```

## API Routes

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/projects` | List projects |
| `POST` | `/api/projects` | Create project |
| `PATCH` | `/api/projects/:id` | Update status or owner |
| `DELETE` | `/api/projects/:id` | Remove project |

