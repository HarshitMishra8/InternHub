# InternHub - AI-Powered Internship Platform

**An intelligent job/internship discovery platform for students with AI resume analysis and smart job recommendations.**

![Node.js](https://img.shields.io/badge/Node.js-v18+-green)
![React](https://img.shields.io/badge/React-18+-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 🚀 Features

### For Students
- **AI Resume Analyzer** - Upload resume, get ATS score, skill extraction, and personalized recommendations
- **Smart Job Recommendations** - AI-powered job matching based on skills, experience, and preferences
- **Student Dashboard** - Track applications, profile strength, and AI insights
- **Job Search & Browse** - Filter by role, location, company, and skills
- **Apply Management** - Track all applications and their statuses

### For Recruiters/Companies
- **Company Management** - Create and manage company profiles
- **Job Posting** - Post jobs with skill requirements, job type, salary, and openings
- **Applicant Tracking** - View and manage applications
- **Admin Dashboard** - Job analytics and candidate management

---

## 📁 Project Structure

```
InternHub/
├── backend/
│   ├── controllers/
│   │   ├── resume.controller.js         # Resume upload & AI analysis
│   │   ├── recommendation.controller.js # AI job recommendations
│   │   ├── job.controller.js
│   │   ├── company.controller.js
│   │   ├── application.controller.js
│   │   └── user.controller.js
│   ├── routes/
│   │   ├── resume.route.js
│   │   ├── recommendation.route.js
│   │   ├── job.route.js
│   │   ├── company.route.js
│   │   ├── application.route.js
│   │   └── user.route.js
│   ├── models/ (MongoDB or CSV)
│   ├── middlewares/
│   ├── utils/
│   ├── index.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/components/
│   │   ├── ResumeUploader.jsx           # Resume upload & analysis
│   │   ├── RecommendedJobs.jsx          # AI recommendations
│   │   ├── StudentDashboard.jsx         # Student home page
│   │   ├── admin/PostJobEnhanced.jsx    # Enhanced job posting
│   │   ├── shared/Navbar.jsx            # Modern navigation
│   │   └── ... other components
│   ├── redux/                           # Redux state management
│   ├── utils/constant.js                # API endpoints
│   └── package.json
│
└── README.md
```

---

## 🔑 Key API Endpoints

```
Resume & AI
POST    /api/v1/resume/upload           - Upload resume
POST    /api/v1/resume/analyze          - Analyze resume with AI
GET     /api/v1/resume/analysis         - Get analysis results

Jobs & Recommendations
GET     /api/v1/job                     - Get all jobs
POST    /api/v1/job/post                - Post new job
GET     /api/v1/recommendations         - Get AI recommendations
GET     /api/v1/recommendations/match/:id - Match score

Applications
POST    /api/v1/application/apply/:id   - Apply for job
GET     /api/v1/application/get         - Get applied jobs
```

---

## 🛠️ Installation & Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env  # Fill environment variables
npm run dev           # Start at http://localhost:5001
```

### Frontend
```bash
cd frontend
npm install
npm run dev           # Start at http://localhost:5173
```

---

## 🎨 Design

- **Colors**: Purple (#7c3aed) + Blue (#3b82f6) gradient
- **Components**: Radix UI + Tailwind CSS
- **Icons**: Lucide Icons
- **Responsive**: Mobile-first design

---

## 🤖 AI Features

1. **Resume Analyzer** - ATS scoring + skill extraction
2. **Job Recommendations** - Algorithm-based matching (40% skills, 30% experience, 30% preferences)
3. **Profile Strength** - Real-time profile completion tracking

---

## 💼 Portfolio Features

- Full-stack architecture (React + Node.js + Express)
- JWT authentication with secure passwords
- File uploads to Cloudinary
- Redux state management
- CSV or MongoDB persistence
- Modern UI with gradients & animations
- Proper error handling & validation
- Production-ready code structure

---

## 🚀 Deployment

**Frontend**: Vercel  
**Backend**: Vercel / Railway / Render

---

## 📝 License

MIT - Use for portfolio projects

---

**Made for students and internship seekers** ❤️

## Problem Statement
Traditional job search platforms face several challenges, including:
- **Lack of Transparency** – Job seekers struggle to find authentic job postings and recruiter details.
- **Inefficient Communication** – Delays in responses from recruiters.
- **Cumbersome Application Process** – Lack of a streamlined way to apply and track applications.
- **Limited Filtering Options** – Difficulty in narrowing down job listings based on preferences.

## Our Solution
**Engineer’s Depot** offers a seamless and efficient way for job seekers and recruiters to connect:

- **Job Listings & Filters** – Browse and filter jobs based on role, location, salary, and experience.
- **User Authentication** – Secure login for job seekers and recruiters using JWT authentication.
- **Admin Dashboard** – Manage job postings, users, and reported issues.
- **Application Tracking** – Job seekers can track their applications in one place.

## Tech Stack
- **Frontend:** React.js, React Router, Tailwind CSS  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB, Mongoose ORM  
- **Authentication:** JWT, Cookies  

## Project Team
- [Harsh Patel](https://github.com/Harsh260105)
- [Hemax Patel](https://github.com/hemaxpatel)
- [Het Patel](https://github.com/hetpatel203)

## Installation & Setup
1. Clone the repository:
   ```sh
   https://github.com/Harsh260105/Engineers-Depot.git
   ```
2. Install dependencies for backend:
   ```sh
   cd backend
   npm install
   ```
3. Start the backend server:
   ```sh
   npm start
   ```
4. Install dependencies for frontend:
   ```sh
   cd frontend
   npm install
   ```
5. Start the frontend:
   ```sh
   npm run dev
   ```

---
Empowering job seekers and recruiters – **Engineer’s Depot** is the future of job search and hiring!

