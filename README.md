# CortexAI

CortexAI is a web application prototype with a React frontend, a Node.js API gateway, and an authentication service. The frontend currently supports signing in with Google through Firebase Authentication.

> **Current status:** The frontend sign-in flow is implemented, but the backend auth service currently exposes only a basic health response. The gateway is configured to proxy `/auth` requests; complete auth API routes are not yet wired up.

## Tech stack

- **Frontend:** React, Vite, Tailwind CSS, Firebase Authentication
- **Backend:** Node.js, Express
- **Data:** MongoDB via Mongoose
- **Gateway:** Express with `express-http-proxy`

## Project structure

```text
.
├── backend/
│   ├── gateway/                 # API gateway
│   └── services/
│       └── auth/                # Authentication service and MongoDB setup
└── frontend/                    # React/Vite application
```

## Prerequisites

- Node.js and npm
- A MongoDB instance, if running the auth service
- A Firebase project with Google sign-in enabled, if using frontend sign-in

## Local development

Install dependencies and configure the environment files before starting the services. Run each command group from the project root in a separate PowerShell terminal.

### 1. Configure the frontend

Create `frontend/.env` with the Firebase web API key:

```dotenv
VITE_FIREBASE_API_KEY=your_firebase_web_api_key
```

The other Firebase web-app settings are currently configured in `frontend/utils/firebase.js`. Add `localhost` to the authorized domains in Firebase Authentication.

```powershell
Set-Location frontend
npm install
npm run dev
```

Vite prints the local URL when the development server starts.

### 2. Configure and run the auth service

Create `backend/services/auth/.env`:

```dotenv
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/cortexai
```

The service reads `MONGO_URI` (not `MONGODB_URI`) to connect to MongoDB.

```powershell
Set-Location backend/services/auth
npm install
npm run dev
```

The service listens on the configured port and responds at `/` with a basic health message.

### 3. Configure and run the gateway

Create `backend/gateway/.env`:

```dotenv
PORT=8000
AUTH_SERVICE=http://localhost:5000
```

```powershell
Set-Location backend/gateway
npm install
npm run dev
```

The gateway health response is available at `http://localhost:8000/`. It proxies requests under `/auth` to the configured auth service; the auth service does not yet define corresponding auth routes.

## Available frontend scripts

Run these from `frontend/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Security

- Never commit `.env` files, Firebase service-account credentials, or other secrets.
- The backend Firebase Admin configuration references `backend/services/auth/serviceAccountKey.json`. Keep this file private and provide credentials through a secure mechanism before using that configuration.
- If a credential is accidentally pushed to GitHub, revoke or rotate it; deleting the file in a later commit does not remove it from Git history.
