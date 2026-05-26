# AI Resume Analyzer + ATS Score Checker

A full-stack web application that helps job seekers analyze their resumes and get ATS (Applicant Tracking System) compatibility scores. The application provides AI-powered insights to improve resume quality and increase chances of getting past automated screening systems.

## 🎯 Features

### Resume Analysis
- **Upload & Parse**: Upload resumes in PDF or DOCX format
- **ATS Scoring**: Get a comprehensive ATS compatibility score (0-100)
- **Format Analysis**: Validate resume structure and sections
- **Keyword Detection**: Identify technical and business keywords
- **Missing Keywords**: Get suggestions for keywords to add

### Job Matching
- **Job Description Comparison**: Compare your resume against job descriptions
- **Keyword Matching**: See which job requirements you match
- **Compatibility Level**: Get Excellent/Good/Moderate/Low ratings
- **Tailored Recommendations**: Get specific suggestions to improve job fit

### Recommendations
- Add missing keywords and skills
- Improve resume structure and sections
- Use action verbs and quantifiable metrics
- Optimize for specific jobs

## 🏗️ Project Structure

```
ats-resume-analyzer/
├── backend/                    # Node.js/Express API
│   ├── src/
│   │   ├── server.js          # Main server file
│   │   ├── resumeParser.js    # PDF/DOCX parsing
│   │   ├── atsAnalyzer.js     # ATS scoring logic
│   │   └── jobMatcher.js      # Job description matching
│   ├── uploads/               # Uploaded files storage
│   └── package.json
├── frontend/                   # React application
│   ├── public/
│   │   └── index.html         # HTML template
│   ├── src/
│   │   ├── App.js             # Main app component
│   │   ├── components/
│   │   │   ├── ResumeUploader.js
│   │   │   ├── ATSAnalysis.js
│   │   │   └── JobMatcher.js
│   │   └── index.js           # React entry point
│   └── package.json
├── .github/
│   └── copilot-instructions.md
└── package.json
```

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ and npm
- Git

### Installation

1. **Clone or extract the project**
   ```bash
   cd ats-resume-analyzer
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```

   This will install:
   - Root dependencies
   - Backend dependencies
   - Frontend dependencies

3. **Setup environment files**
   ```bash
   # Backend
   cp backend/.env.example backend/.env
   
   # Frontend
   cp frontend/.env.example frontend/.env
   ```

4. **Start the development servers**
   ```bash
   npm start
   ```

   This runs both backend (port 5000) and frontend (port 3000) concurrently.

   Or run separately:
   ```bash
   # Terminal 1 - Backend
   npm run backend:dev
   
   # Terminal 2 - Frontend
   npm run frontend
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📋 API Endpoints

### Resume Upload & Analysis
- **POST** `/api/upload` - Upload and analyze resume
  - Body: `FormData` with `resume` file
  - Returns: Resume text and ATS analysis

### Direct Analysis
- **POST** `/api/analyze` - Analyze resume text
  - Body: `{ "resumeText": "..." }`
  - Returns: ATS analysis results

### Job Matching
- **POST** `/api/match` - Match resume to job description
  - Body: `{ "resumeText": "...", "jobDescription": "..." }`
  - Returns: Match score and keyword analysis

### Health Check
- **GET** `/api/health` - Check server status
  - Returns: `{ "status": "Server is running" }`

## 🎨 UI Features

### Dashboard Tabs
1. **Upload Resume** - File upload with drag & drop
2. **ATS Analysis** - Detailed score breakdown and recommendations
3. **Job Matcher** - Compare resume to job descriptions

### Score Display
- **Visual Score Circle**: Shows ATS score with color coding
- **Letter Grade**: A-F grading system
- **Breakdown Charts**: Format and keyword scores
- **Compatibility Level**: Excellent/Good/Moderate/Low

## 🔧 Technology Stack

### Backend
- **Express.js** - Web framework
- **Multer** - File upload handling
- **pdf-parse** - PDF text extraction
- **Mammoth** - DOCX parsing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI framework
- **Axios** - HTTP client
- **CSS3** - Styling with responsive design

## 📊 ATS Scoring Algorithm

The ATS score is calculated based on:

1. **Format Score (25 points)** - Presence of key sections
   - Contact Information
   - Professional Summary
   - Experience
   - Education
   - Skills
   - Certifications

2. **Keyword Score (35 points)** - Technical and business keywords
   - Programming languages
   - Frameworks and tools
   - Soft skills
   - Business terms

3. **Readability (15 points)** - Document structure quality
   - Appropriate line count
   - Proper formatting

4. **Length (15 points)** - Resume length appropriateness
   - Minimum: 500 characters
   - Maximum: 3000 characters

5. **Action Verbs (10 points)** - Use of strong action verbs
   - Achieved, Developed, Implemented, etc.

## 🎯 Usage Examples

### Analyzing a Resume
1. Go to "Upload Resume" tab
2. Drag & drop or click to select a PDF/DOCX file
3. Click "Analyze Resume"
4. View detailed ATS score and recommendations

### Matching to Job
1. Go to "ATS Analysis" tab
2. Switch to "Job Matcher" tab
3. Paste a job description
4. Click "Calculate Match Score"
5. Review matched and missing keywords

## 🚨 Troubleshooting

### Backend Issues
- **Port 5000 already in use**: Change PORT in `.env`
- **File upload errors**: Ensure `uploads/` directory exists
- **Module not found**: Run `npm install` in backend folder

### Frontend Issues
- **Proxy errors**: Check backend is running on port 5000
- **CORS errors**: Verify backend CORS middleware is enabled
- **File won't upload**: Ensure file is PDF or DOCX format

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
```

## 🔮 Future Enhancements

- [ ] User authentication and profile storage
- [ ] Resume templates
- [ ] LinkedIn profile import
- [ ] Job listing scraping and auto-matching
- [ ] AI writing suggestions
- [ ] Export recommendations as PDF
- [ ] Mobile app version
- [ ] Interview preparation tips
- [ ] Skill gap analysis
- [ ] ATS system-specific optimization

## 📄 License

MIT License - Feel free to use this project for personal and commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Made with ❤️ to help job seekers succeed**
