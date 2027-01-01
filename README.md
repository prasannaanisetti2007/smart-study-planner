# Smart Study Planner
Students plan study sessions, see in-app reminders and track daily progress.

## Features
Register/login/logout, session CRUD, Completed/Pending, Due Now and Overdue labels, daily summary, protected pages.

## Technologies
MongoDB, Express, React (Vite), Node.js, Mongoose, JWT, bcrypt

## Setup
1. `cd server && npm install`, copy `.env.example` to `.env`, fill it in, `npm run dev`
2. `cd client && npm install`, copy `.env.example` to `.env`, `npm run dev`

Server variables: PORT, MONGO_URI, JWT_SECRET, CLIENT_URL. Client: VITE_API_URL.

## API
| Method | Endpoint | Login needed |
|---|---|---|
| POST | /api/auth/register | No |
| POST | /api/auth/login | No |
| GET, POST | /api/sessions | Yes |
| GET, PUT, DELETE | /api/sessions/:id | Yes |

## Test login
(add a demo account after deploying)

## Links and screenshots
(live link; Login, Dashboard, Add Session, Progress summary)

## AI usage
| Prompt I used | How I checked it / what I changed |
|---|---|
| (fill in) | |
| (fill in) | |
| (fill in) | |
