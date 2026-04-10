# Job Listing and Apply System

Simple MERN-style project with:
- React frontend for job list, details, and apply flow
- Express backend APIs
- MongoDB Atlas for persistent jobs and applications

## Features

- Job list page with 6 dummy jobs
- Job details page with full description
- Apply button with success message: "Applied successfully"
- Location filter on job list
- Mobile-friendly responsive UI

## Tech Stack

- Frontend: React + Vite + Axios + React Router
- Backend: Node.js + Express + Mongoose
- Database: MongoDB Atlas

## APIs

- GET /
- GET /health
- GET /jobs
- GET /jobs/:id
- POST /apply
- GET /applications

### POST /apply body

```json
{
  "jobId": 1,
  "name": "Ashish",
  "email": "ashish@example.com",
  "address": "Bangalore, India",
  "qualification": "B.Tech CSE",
  "collageName": "ABC Institute of Technology"
}
```

## Project Structure

- backend/ : Express + MongoDB API
- frontend/ : React application

### Backend MVC Structure

- src/models : Mongoose models
- src/controllers : Request handlers
- src/routes : API routes
- src/middlewares : Logging and error middlewares
- src/config : Environment and DB connection setup
- src/data/jobs.seed.js : Seed data source
- src/seeders : Seeding logic and script runner

## Setup Instructions

### 1) Backend setup

```bash
cd backend
cp .env.example .env
```

Update `.env` with your MongoDB Atlas URI.

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/job_portal?retryWrites=true&w=majority&appName=<app-name>
DNS_SERVERS=8.8.8.8,1.1.1.1
CORS_ORIGIN=http://localhost:5173
```

Run backend:

```bash
npm install
npm start
```

Run seed script manually:

```bash
npm run seed
```

### 2) Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on Vite default URL and calls backend at `http://localhost:5000`.

## Notes

- On first backend start, dummy jobs are auto-seeded into MongoDB if jobs collection is empty.
- Applications are stored in MongoDB collection when users apply.
- Duplicate applications for the same job and applicant name are prevented by backend validation.
- Health endpoint includes backend status, database state, uptime, and version metadata.

## Submission

Push this project to your GitHub repository and include this README.
