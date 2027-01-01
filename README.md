# Smart Study Planner
A MERN app where students plan study sessions, see in-app reminders and track daily progress.

**Live app:** https://study-planner-prasanna.onrender.com

**API:** https://study-planner-api-prasanna.onrender.com

(Free hosting: the first request may take about a minute.)

**Test login:** test@example.com / test123

## Features
Register, login, logout, add/edit/delete sessions, Completed/Pending, Due Now and Overdue labels, daily progress, protected pages.

## Technologies
MongoDB Atlas, Express, React (Vite), Node.js, Mongoose, JWT, bcrypt, Render

## Setup
1. `cd server`, `npm install`, copy `.env.example` to `.env`, fill it, `npm run dev`
2. `cd client`, `npm install`, copy `.env.example` to `.env`, `npm run dev`

Environment variables: `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `VITE_API_URL`

## API endpoints
| Method | Endpoint | Login needed |
|---|---|---|
| POST | /api/auth/register | No |
| POST | /api/auth/login | No |
| GET, POST | /api/sessions | Yes |
| GET, PUT, DELETE | /api/sessions/:id | Yes |

## AI usage (Claude)
| Prompt | How I checked it / what changed |
|---|---|
| "help me build this project" (with the requirement document) | Got starter code; ran it and tested the features |
| Pasted the npm audit output | Updated bcrypt and mongoose; audit showed 0 vulnerabilities |
| Pasted the MongoDB connection error | Changed Atlas IP access; API connected |
| Shared the browser console CORS error | Fixed CLIENT_URL on Render; login worked |

## Screenshots
<img width="1920" height="1080" alt="Create Account" src="https://github.com/user-attachments/assets/2312e7a2-52fb-4689-bcb0-5d77438f8cb6" />
<img width="1920" height="1080" alt="Progress summary" src="https://github.com/user-attachments/assets/b25ca15c-8f90-406c-8b6d-83c0feabacf1" />
<img width="1920" height="1080" alt="Add Session" src="https://github.com/user-attachments/assets/ebb3759f-42bb-40a1-a078-fabfd9e73749" />
<img width="1920" height="1080" alt="Dashboard" src="https://github.com/user-attachments/assets/ffbdacc4-a8d7-40d8-8351-fb8b9467fe92" />
<img width="1920" height="1080" alt="login" src="https://github.com/user-attachments/assets/7d747b0e-bf9d-4242-9aea-dad4a2cbb7fe" />



