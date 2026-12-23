# E-commerce Platform

An online shopping application built with Java, Spring Boot and React.
It starts as a single backend and will be split into microservices later.

## Status

Week 1: project setup and design.

## Structure

| Folder | Contents |
|---|---|
| `backend/` | Spring Boot application |
| `frontend/` | React application |
| `infra/` | Deployment and cloud configuration |
| `docs/` | Requirements, database design and decisions |

## Run the local database and cache

Requires Docker Desktop.

1. Copy `.env.example` to `.env` and change the password.
2. Run `docker compose up -d`.
3. Run `docker compose ps` and check that both services are healthy.

PostgreSQL runs on port 5432 and Redis on port 6379.

## Run the frontend

Requires a recent version of Node.js (built and tested with Node 24).

1. Run `cd frontend`.
2. Run `npm install`.
3. Run `npm run dev` and open http://localhost:5173.

It uses sample products from `frontend/public/products.json` until the backend is ready.

## Git workflow

- `main` always works. Do not commit to it directly after the first commit.
- Create a branch for each task, such as `feature/product-api` or `docs/requirements`.
- Open a pull request, review it, then merge.
- Commit messages: `feat:`, `fix:`, `docs:`, `test:`, `chore:`.
