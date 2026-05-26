import React, { useState } from 'react';
import './App.css';
import ResumeUploader from './components/ResumeUploader';
import ATSAnalysis from './components/ATSAnalysis';
import JobMatcher from './components/JobMatcher';
import Suggestions from './components/Suggestions';

function App() {
  const [activeTab, setActiveTab] = useState('upload');
  const [resumeText, setResumeText] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleAnalysisComplete = (text, result) => {
    setResumeText(text);
    setAnalysisResult(result);
    setActiveTab('results');
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="container">
          <h1>AI Resume Analyzer</h1>
          <p>Get your ATS compatibility score and improve your resume</p>
        </div>
      </header>

      <div className="container">
        <div className="tabs">
          <button
            className={`tab-button ${activeTab === 'upload' ? 'active' : ''}`}
            onClick={() => setActiveTab('upload')}
          >
            📄 Upload Resume
          </button>
          <button
            className={`tab-button ${activeTab === 'results' ? 'active' : ''}`}
            onClick={() => setActiveTab('results')}
            disabled={!analysisResult}
          >
            📊 ATS Analysis
          </button>
          <button
            className={`tab-button ${activeTab === 'suggestions' ? 'active' : ''}`}
            onClick={() => setActiveTab('suggestions')}
            disabled={!analysisResult}
          >
            💡 Suggestions
          </button>
          <button
            className={`tab-button ${activeTab === 'matcher' ? 'active' : ''}`}
            onClick={() => setActiveTab('matcher')}
            disabled={!resumeText}
          >
            🎯 Job Matcher
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'upload' && (
            <ResumeUploader onAnalysisComplete={handleAnalysisComplete} />
          )}
          {activeTab === 'results' && analysisResult && (
            <ATSAnalysis analysis={analysisResult} resumeText={resumeText} />
          )}
          {activeTab === 'suggestions' && (
            <Suggestions analysis={analysisResult} resumeText={resumeText} />
          )}
          {activeTab === 'matcher' && resumeText && (
            <JobMatcher resumeText={resumeText} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
