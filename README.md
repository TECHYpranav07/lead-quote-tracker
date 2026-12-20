# Client Lead & Quote Tracker

A minimal MERN application for recording client leads, tracking their status, and keeping quote details and notes together.

## 1. Project name & description

Client Lead & Quote Tracker is a small web application for managing prospective clients and their quotes from a single lead pipeline.

## 2. Features & workflows

- Add a lead with a client name, contact, service type, optional quote amount, and notes. New leads default to `New`.
- View leads, filter them by status, or search their name, contact, service type, and notes.
- Change a lead's status inline or delete it.
- Use the health endpoint at `GET /api/health` to check that the server is available.

## 3. Technologies used

- MongoDB Community Server 8.2.0, running locally and managed or inspected with MongoDB Compass
- Node.js and Express
- Mongoose
- React and Vite

## 4. Architecture

- `server/` contains the Express API, MongoDB connection, Mongoose Lead model, lead controller and routes, and error middleware.
- `client/` contains the Vite React application, API helpers, and lead form, filters, and table.
- The client sends requests to the server's `/api/leads` endpoints. The server connects to the local MongoDB database.

## 5. Setup & environment

Prerequisites: Node.js/npm and MongoDB Community Server 8.2.0. Start the local MongoDB service and, if desired, connect to it in MongoDB Compass using `mongodb://127.0.0.1:27017`.

Install dependencies from the repository root:

```powershell
npm install
npm --prefix client install
```

Create `server/.env` from `server/.env.example` and set values for your machine:

```dotenv
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/client_lead_tracker
CLIENT_URL=http://localhost:5173
```

Set the client API URL in `client/.env`:

```dotenv
VITE_API_URL=http://localhost:5000/api/leads
```

Keep local `.env` files private and do not commit database credentials.

## 6. Run commands

Run the API from the repository root:

```powershell
npx nodemon server/src/server.js
```

In a second terminal, start the Vite client:

```powershell
npm --prefix client run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`). The server listens on port `5000` by default and connects to MongoDB before listening.

## 7. Screenshots & demo

Add screenshots at the following paths to display them here:

![Lead tracker dashboard](docs/dashboard.png)

![MongoDB Compass database view](docs/compass.png)

## 8. Code0 experience

The server foundation, lead API, and client UI were delivered as approved Code0 work items. Each plan specified its scope and verification before implementation; completed work items and their reported checks are summarized below.

## 9. Verified Code0 tasks

1. **Server foundation:** Added the Lead schema, database connection, CORS configuration, and health endpoint. Verified with `node --check` on the three server files; syntax check passed.
2. **Lead API:** Added list/search/filter, create, update, and delete handlers, routes, and error middleware. Verified with `node --check` on the new and changed files; syntax check passed.
3. **Tracker UI:** Added the API helpers, form, filters, table, and loading/empty/error states. `npm --prefix client run lint` and `npm --prefix client run build` both passed.
4. **API base URL alignment:** Set the client default to `http://localhost:5000/api/leads` when `VITE_API_URL` is unset, matching the server mount at `/api/leads`. Client lint and build passed after this change. This was a verified follow-up, not a separate approved Code0 work item.

These checks covered syntax, lint, and production compilation only. Live MongoDB/API interactions were not verified.

## Known Limitations

- `GET /api/leads/:id` is not implemented. For example, `GET /api/leads/123` falls through to Express's 404 response.
- `PATCH /api/leads/:id` and `DELETE /api/leads/:id` validate IDs; an invalid ID returns JSON `{"error":"Invalid lead ID"}`. A valid-format ID with no matching lead returns 404.
- The repository has no configured automated test suite, and database-backed runtime behavior still depends on a working local MongoDB connection.
