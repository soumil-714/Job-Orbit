# JobOrbit

JobOrbit is a full-stack job portal web application where recruiters can post opportunities and candidates can explore and apply to jobs or internships.

The platform focuses on a simple and clean hiring workflow — from job posting to application management.

This project was built to understand real-world product architecture, authentication flow, dashboard design, and relational data handling.

---

## Features

### Candidate Side
- Browse latest job and internship opportunities
- Search and filter jobs by category and location
- View detailed job descriptions
- Apply to jobs with one click
- Track applied jobs status
- Clerk based secure authentication

### Recruiter Side
- Recruiter login dashboard
- Post new jobs or internships
- Toggle job visibility
- Delete job postings
- View all applicants for each job
- Accept or reject applications

### System Features
- Role based flows (Candidate / Recruiter)
- Secure JWT authentication for recruiters
- Clerk authentication for users
- Rich text job description editor (Quill)
- Optimistic UI updates
- Cascade deletion handling for relational data
- Responsive modern UI with TailwindCSS

---

## Tech Stack

**Frontend**
- React (Vite)
- Tailwind CSS
- React Router
- Axios
- React Toastify
- Quill Editor
- Clerk Authentication

**Backend**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Cloudinary (image uploads)

**Deployment**
- Frontend: Vercel  
- Backend: Node server

---

## Project Structure
client/
components/
pages/
context/
assets/

server/
controllers/
models/
routes/
middlewares/
utils/


---

## Key Learning Outcomes

- Designing recruiter and candidate workflows
- Handling relational data consistency (Jobs ↔ Applications)
- Managing authentication using two different strategies
- Implementing protected routes and dashboards
- Optimistic UI patterns for better UX
- Production debugging and data safety handling
- Structuring scalable React + Express applications

---

## Future Improvements

- Edit job feature for recruiters
- Job status management (Open / Closed)
- Recruiter analytics dashboard
- Job bookmarking for candidates
- Email notifications for application updates
- Recommendation system for relevant jobs

---
## Ongoing Improvements

- This project is still evolving. New features and improvements will continue to be added as part of learning and experimentation with real-world product requirements.

- Future updates may include enhanced recruiter tools, better job discovery experience, analytics, and performance optimizations.

---
## Installation

### Clone the repository
https://github.com/soumil-714/Job-Orbit

### Frontend
cd client
npm install
npm run dev

### Backend
cd server
npm install
npm run server


---

## Environment Variables

Create a `.env` file in the server:
MONGO_URI=
JWT_SECRET=
CLOUDINARY_NAME=
CLOUDINARY_KEY=
CLOUDINARY_SECRET=


Frontend `.env`:
VITE_BACKEND_URL=
VITE_CLERK_PUBLISHABLE_KEY=


---

## Author

Soumil Jain  
Built as a learning project to understand full-stack product development and real-world job portal workflows.
