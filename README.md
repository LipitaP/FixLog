# FixLog

FixLog stops developers debugging the same error twice. Paste an error: if it has been solved before, you see the cause and fix. If not, you save your solution for next time.

## Features
- Register and log in
- Check whether a pasted error was solved before
- Save the cause and fix for a new error
- Ignore changing details such as folders, line numbers, timestamps and database IDs
- Mask common secrets before storing
- Search saved errors
- Light and dark themes, show or hide password
- Count how often a solved error comes back
- Limit repeated failed logins

## Technologies
React, Vite, Node.js, Express, MongoDB Atlas, Mongoose, JSON Web Tokens, bcryptjs, Node test runner.

## Architecture
React calls an Express API (through the Vite proxy in development), which stores data in MongoDB.

```
client/src     React pages and API helper
server/src
  routes/      authentication and error endpoints
  middleware/  token check
  models/      User and ErrorEntry
  utils/       secret masking and fingerprinting, with tests
```

Matching: secrets are masked, the message and up to three of your own stack frames are kept, changing details are removed, and the result is hashed with SHA-256.

## Setup
Requires Node.js 22.12 or later and a MongoDB Atlas cluster.

```bash
git clone https://github.com/LipitaP/FixLog.git
cd FixLog/server
npm install
cd ../client
npm install
```

Create `server/.env`:
```
PORT=5000
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=a-long-random-string
```

## Run
Terminal 1: `cd server` then `npm run dev`

Terminal 2: `cd client` then `npm run dev`

Open the address Vite prints, usually http://localhost:5173.

## Tests
`cd server` then `npm test`. Tests cover fingerprinting and secret masking.

## Screenshots

![Login page](screenshots/login.jpeg)

![Paste an error](screenshots/home.jpeg)

![Solved before and search](screenshots/search.jpeg)

## AI development experience
I used Code0 to understand and review my code. Details are in [CODE0_LOG.md](CODE0_LOG.md).

1. Traced the error matching flow, and found mistakes in its explanation.
2. Reviewed secret masking. I fixed the hyphenated API key gap and rejected claims that were already handled.
3. Reviewed authentication for security weaknesses.

I also used Claude for planning, code and guidance.

## Known limitations
- Rule-based matching can miss similar errors or merge different ones, such as URL paths ending the same way.
- File paths containing spaces are not fully removed.
- Secret masking is best effort. Cloud keys and raw tokens are not detected.
- All users share one knowledge base, and entries cannot be edited or deleted.
- The login token is kept in localStorage.
- There is no rate limiting.
- There are no automated API or UI tests.
- The login rate limit resets when the server restarts.