# Expensetracker
Track smarter, spend wiser — your ultimate MERN-driven financial sidekick.

## Quick Start (pnpm + Docker)

These commands show how to copy example env files, install with `pnpm`, start the frontend and backend locally, and run the MongoDB container with Docker Compose.

Run from the repository root.

1) Start containers (MongoDB + mongo-express)

```bash
# copy backend env template and edit if needed
cp Expensetracker/backend/.env.example Expensetracker/backend/.env

# start mongo + mongo-express (uses ./docker-compose.yml)
docker compose up -d
```

2) Backend: install and run with `pnpm`

```bash
cd Expensetracker/backend
# install dependencies
pnpm install

# ensure .env exists (see .env.example) and contains MONGO_URI and FRONTEND_URL
# start backend (script name may be `start` or `dev` depending on package.json)
pnpm run start

# if you prefer development watch mode (if defined):
pnpm run dev
```

3) Frontend (Vite): install and run with `pnpm`

```bash
cd ../frontend/expense-tracker
# copy example env and adjust VITE_API_URL to your backend (e.g. http://localhost:5000)
cp .env.example .env

# install dependencies
pnpm install

# start dev server
pnpm run dev

# build for production
pnpm run build
```

4) Stopping the containers

```bash
# from repo root
docker compose down
```

Notes
- Use `MONGO_URI` in `Expensetracker/backend/.env` to point to the running Mongo: when using `docker compose` from the repo root and the backend runs on your host, keep `mongodb://<user>:<pass>@localhost:27017/<db>?authSource=admin`.
- If you containerize the backend inside the same compose network, use `mongo` as the hostname: `mongodb://<user>:<pass>@mongo:27017/<db>?authSource=admin`.
- Do not commit `.env` files with secrets.

