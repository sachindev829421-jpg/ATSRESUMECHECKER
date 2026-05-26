# AI Resume Analyzer + ATS Score Checker

This project is a full-stack application that helps job seekers analyze their resumes and get ATS (Applicant Tracking System) compatibility scores.

## Project Structure
- `backend/` - Express.js server with resume parsing and ATS analysis
- `frontend/` - React application for user interface
- `shared/` - Shared types and utilities

## Key Technologies
- React 18+ for frontend
- Express.js for backend API
- Multer for file uploads
- PDF parsing (pdf-parse)
- Natural language processing for content analysis
- Tailwind CSS for styling

## Main Features
1. Resume Upload & Parsing - Extract text and structure from PDF/DOCX files
2. ATS Scoring - Evaluate resume compatibility with ATS systems
3. Job Matching - Compare resume against job descriptions
4. Keyword Analysis - Identify missing keywords and skills
5. Improvement Recommendations - Suggestions to improve ATS score

## Development Commands
- Backend: `cd backend && npm start`
- Frontend: `cd frontend && npm start`
- Full stack: See scripts in root package.json

## API Endpoints
- `POST /api/analyze` - Analyze resume and get ATS score
- `POST /api/upload` - Upload resume file
- `POST /api/match` - Match resume against job description
