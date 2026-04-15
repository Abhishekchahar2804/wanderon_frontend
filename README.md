# Frontend Documentation

This frontend is the client application for the WanderOn authentication assignment. It is built with React, TypeScript, and Vite, and communicates with the backend using cookie-based authentication.

## Purpose

The frontend is responsible for:

- showing registration and login forms
- sending auth requests to the backend
- loading the current authenticated user
- handling protected page access
- recovering sessions through refresh flow
- allowing the user to log out

## Tech Stack

- React
- TypeScript
- Vite
- React Router DOM
- Axios

## Folder Structure

```text
src/
  api/         Axios client
  components/  Shared UI and route guard components
  context/     Authentication state management
  hooks/       Custom hooks
  pages/       Route-level pages
```

## Application Flow

### Register

1. User fills in registration form
2. Frontend sends form data to `POST /api/auth/register`
3. Backend sets access and refresh cookies
4. Frontend stores returned user data in auth context
5. User is redirected to dashboard

### Login

1. User enters email and password
2. Frontend sends request to `POST /api/auth/login`
3. Backend sets fresh auth cookies
4. Frontend updates auth context
5. User is redirected to dashboard

### Session Restore

On app load:

1. Frontend calls `GET /api/auth/me`
2. If access token is still valid, user is restored
3. If access token is expired and backend returns `401`, frontend calls `POST /api/auth/refresh`
4. If refresh succeeds, session is restored without forcing login again

### Protected Route

- `ProtectedRoute` checks whether the user is authenticated
- if not authenticated, user is redirected to `/login`
- if auth state is still loading, a loading state is shown

### Logout

1. Frontend calls `POST /api/auth/logout`
2. Backend clears cookies
3. Frontend clears auth context
4. User is redirected to login

## State Management

Authentication state is handled with React Context.

The auth context stores:

- current user
- loading state
- `register`
- `login`
- `logout`

Main file:

- [src/context/AuthContext.tsx]

## Routing

Routes are defined in:

- [src/App.tsx]

Current routes:

- `/login`
- `/register`
- `/dashboard`
- `/` redirects based on auth state

## API Communication

Axios is configured in:

- [src/api/client.ts]

Important configuration:

- `withCredentials: true`

This is required because authentication depends on cookies rather than local storage.

## UI Structure

Main page files:

- [src/pages/RegisterPage.tsx]
- [src/pages/LoginPage.tsx]
- [src/pages/DashboardPage.tsx]

Shared components:

- [src/components/AuthShell.tsx]
- [src/components/ProtectedRoute.tsx]

Styling:

- [src/styles.css]

## Environment Variables

Create a `.env` file in the `frontend` folder.

Required value:

- `VITE_API_BASE_URL`

Example:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## How To Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Design Choices

- kept the frontend small and focused on auth flow only
- used context instead of a heavier state library because the app scope is limited
- protected route logic is isolated in a separate component
- refresh flow is handled in auth initialization so session recovery feels seamless
- TypeScript is used to keep API responses and auth state predictable

## Security Notes

- frontend does not store tokens in local storage
- auth relies on secure cookies managed by the backend
- protected routes depend on backend verification, not just client state


