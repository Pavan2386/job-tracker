# Job Tracker

A MERN app that keeps job applications in one place, so you know what you applied for and where each one stands.

## Features

- Add, edit and delete applications
- Move each one through Applied, Interview, Offer or Rejected
- Search by company or role (debounced), and filter by status
- Client and server validation with readable error messages

## Technologies

- **Database:** MongoDB with Mongoose
- **Backend:** Node.js, Express 5
- **Frontend:** React 18, Vite
- **Testing:** node:test, Supertest

## Architecture

React UI → `api.js` → Express routes → Mongoose model → MongoDB

```
job-tracker/
├── client/src/
│   ├── App.jsx           # state and data loading
│   ├── api.js            # API client
│   └── components/       # form and list
└── server/
    ├── src/
    │   ├── server.js     # database connection and startup
    │   ├── app.js        # Express setup
    │   ├── routes.js     # API endpoints
    │   ├── model.js      # Mongoose schema
    │   └── errors.js     # error handling
    └── test/             # API tests
```

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/applications?q=&status=` | List, search, filter |
| POST | `/api/applications` | Create |
| PATCH | `/api/applications/:id` | Update |
| DELETE | `/api/applications/:id` | Delete |

## Setup and installation

You need Node.js 20.6 or later and MongoDB (local or Atlas).

```bash
git clone https://github.com/Pavan2386/job-tracker.git
cd job-tracker
cd server
npm install
cp .env.example .env    # Windows Command Prompt: copy .env.example .env
cd ../client
npm install
```

The default `.env` uses a local MongoDB. For Atlas, set `MONGO_URI` to your connection string.

## Running the application

Start the backend from the project folder:

```bash
cd server
npm run dev
```

In a second terminal, start the frontend:

```bash
cd client
npm run dev
```

Open http://localhost:5173.

## Testing

Run `npm test` in the `server` folder. The database workflow test runs only when `MONGO_URI_TEST` points to a disposable database.

PowerShell:

```powershell
$env:MONGO_URI_TEST="mongodb://127.0.0.1:27017/jobtracker_test"
npm test
```

macOS, Linux or Git Bash:

```bash
MONGO_URI_TEST=mongodb://127.0.0.1:27017/jobtracker_test npm test
```

All 6 API tests pass, covering validation, invalid IDs, malformed JSON, unknown routes, and create, search, update and delete.

## Known limitations

- No authentication, so anyone who can reach the API can change the data. Run it locally only.
- No pagination.
- No automated frontend tests.
- Production hosting is not configured.

## Screenshots

### Application list
![Application list](screenshots/list.png)

### Edit form
![Edit form](screenshots/edit.png)

### Debounced search
![Debounced search](screenshots/debounce.png)

## AI development experience

The initial code, tests and README were generated with Claude (Anthropic). I then used Code0 (CodeZero) with GitHub Copilot for the tasks below.

| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| Understand the add flow | Traced the form to MongoDB | Checked the named files | Understood the request flow |
| Debounce search | Planned and added a 300ms delay | One request for a quickly typed search | Fewer API calls |
| Fix edit form after delete | Found the cause and fixed `App.jsx` | Deleting the edited entry resets the form | Stale form bug fixed |

**Setup issue:** Code0 first failed to connect to Copilot CLI. Switching to the standalone CLI install and restarting resolved it.
