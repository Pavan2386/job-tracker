# Job Tracker
A MERN app that keeps job applications in one place, so you know what you applied for and where each one stands.

## Features
- Add, edit and delete applications
- Move each one through Applied, Interview, Offer or Rejected
- Search by company or role, and filter by status
- Client and server validation with readable error messages

## Technologies
MongoDB, Mongoose, Express 5, Node.js, React 18, Vite, node:test, Supertest

## Architecture
React UI → `api.js` → Express routes → Mongoose model → MongoDB

- `server/src`: app setup, startup, routes, model, error handling
- `server/test`: API tests
- `client/src`: API client, App (state) and components

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/applications?q=&status= | List, search, filter |
| POST | /api/applications | Create |
| PATCH | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup and run
Needs Node.js 20.6+ and MongoDB (local or Atlas).

    cd server && npm install && cp .env.example .env   # set MONGO_URI
    npm run dev

    cd client && npm install   # second terminal
    npm run dev                # open http://localhost:5173

## Testing

## Known limitations

## Screenshots
![Application list](screenshots/list.png)
![Edit form](screenshots/edit.png)
![Debounced search](screenshots/debounce.png)

## AI development experience
The initial code, tests and README were generated with Claude (Anthropic).
I then used Code0 (CodeZero) with GitHub Copilot for the tasks below.

| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| Understand the add flow | Traced the form to MongoDB | Checked the named files | Understood the request flow |
| Debounce search | Planned and added a 300ms delay | One request for a quickly typed search | Fewer API calls |
| Fix edit form after delete | Found the cause and fixed `App.jsx` | Deleting the edited entry resets the form | Stale form bug fixed |

Setup issue: Code0 first failed to connect to Copilot CLI. Switching to the standalone CLI install and restarting resolved it.
