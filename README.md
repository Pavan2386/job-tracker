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
`cd server && npm test`. To include the database workflow, use a disposable database:

    MONGO_URI_TEST=mongodb://127.0.0.1:27017/jobtracker_test npm test

Initial check: 5 validation and routing tests passed, the database test was skipped (no MongoDB available), and the client production build succeeded. The UI has not been tried in a browser.

## Known limitations
- No authentication: anyone who can reach the API can change the data. Run it locally only.
- No pagination, and search is not debounced.
- No frontend tests.
- The development proxy is the only client-to-API setup; production hosting is not configured.

## Screenshots
_TODO: add the list view, the edit form and a validation or connection error._

## AI development experience
The initial code, tests and README were generated with Claude (Anthropic).

### Code0 activities
_TODO: complete after doing each activity. Record only what actually happened._

| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
