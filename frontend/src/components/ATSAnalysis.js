import React from 'react';
import './ATSAnalysis.css';

function ATSAnalysis({ analysis, resumeText }) {
  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getScoreGrade = (score) => {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  };

  return (
    <div className="ats-analysis">
      <h2>ATS Analysis Results</h2>

      <div className="score-card">
        <div className="score-display">
          <div className="score-circle" style={{ borderColor: getScoreColor(analysis.atsScore) }}>
            <div className="score-value">{analysis.atsScore}</div>
            <div className="score-label">ATS Score</div>
            <div className="score-grade" style={{ color: getScoreColor(analysis.atsScore) }}>
              Grade: {getScoreGrade(analysis.atsScore)}
            </div>
          </div>
        </div>

        <div className="score-breakdown">
          <h3>Score Breakdown</h3>
          <div className="breakdown-item">
            <span>Format Score</span>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${analysis.formatScore}%` }}></div>
            </div>
            <span className="score-text">{analysis.formatScore}%</span>
          </div>
          <div className="breakdown-item">
            <span>Keyword Score</span>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${analysis.keywordScore}%` }}></div>
            </div>
            <span className="score-text">{analysis.keywordScore}%</span>
          </div>
        </div>
      </div>

      <div className="sections-info">
        <h3>Resume Sections Found</h3>
        <div className="sections-grid">
          {Object.entries(analysis.foundSections).map(([section, found]) => (
            <div key={section} className={`section-item ${found ? 'found' : 'missing'}`}>
              <span className="section-icon">{found ? '✓' : '✗'}</span>
              <span className="section-name">{section}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="keywords-section">
        <h3>Keywords Found ({analysis.foundKeywords.length})</h3>
        <div className="keywords-list">
          {analysis.foundKeywords.slice(0, 15).map((keyword, idx) => (
            <span key={idx} className="keyword-tag found-keyword">
              {keyword}
            </span>
          ))}
        </div>
      </div>

      {analysis.missingKeywords.length > 0 && (
        <div className="keywords-section">
          <h3>Suggested Keywords to Add</h3>
          <div className="keywords-list">
            {analysis.missingKeywords.slice(0, 10).map((keyword, idx) => (
              <span key={idx} className="keyword-tag missing-keyword">
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="recommendations">
        <h3>📝 Recommendations to Improve Your Score</h3>
        <ul>
          {analysis.recommendations.map((rec, idx) => (
            <li key={idx}>{rec}</li>
          ))}
        </ul>
      </div>

      <div className="details-info">
        <h3>Document Statistics</h3>
        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">Total Characters</span>
            <span className="detail-value">{analysis.details.totalCharacters}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Total Lines</span>
            <span className="detail-value">{analysis.details.totalLines}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Contact Info</span>
            <span className="detail-value">{analysis.details.hasContactInfo ? '✓' : '✗'}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Education</span>
            <span className="detail-value">{analysis.details.hasEducation ? '✓' : '✗'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ATSAnalysis;
