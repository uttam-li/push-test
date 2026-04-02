# Backend Docker / MongoDB Quick Start

1. Copy the example env into the backend folder and update values as needed:

   cp .env.example .env

2. From the repository root, start MongoDB and mongo-express:

   docker compose up -d

3. Confirm MongoDB is running on the configured port (default `27017`) and mongo-express on `8081`.

4. Ensure your backend reads `MONGO_URI` from the environment when starting. The example `.env.example` contains a sample `MONGO_URI` value you can adapt.

Notes:
- Do not commit `.env` with real credentials. Use `.env.example` for the template.
- If your backend is containerized later, point its `MONGO_URI` to `mongodb://<user>:<pass>@mongo:27017/<db>?authSource=admin` when used inside the same Docker network.
