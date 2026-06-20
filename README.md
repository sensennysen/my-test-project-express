# Express Project that I might now know what I am doing

Small Node.js + Express backend project

## What is included

- A basic API server
- In-memory task storage
- A tiny health endpoint
- Some tests
- A few TODOs and incomplete decisions

## Run locally

1. Install dependencies
2. Start the server
3. Open `http://localhost:3000`

Example:

```bash
npm install
npm run dev
```

## Endpoints

- `GET /health`
- `GET /api/tasks`
- `POST /api/tasks`
- `PATCH /api/tasks/:id`

There may be more behavior in the code than documented here, I don't know.

## Project layout

```text
src/
  app.js
  server.js
  config/
  routes/
  services/
  middleware/
tests/
```

## Future work

- Add persistence
- Improve validation
- Decide on API versioning
