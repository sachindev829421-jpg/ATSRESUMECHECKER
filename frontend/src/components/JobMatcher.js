import React, { useState } from 'react';
import axios from 'axios';
import './JobMatcher.css';

function JobMatcher({ resumeText }) {
  const [jobDescription, setJobDescription] = useState('');
  const [matchResult, setMatchResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!jobDescription) {
      setError('Please enter a job description');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/match', {
        resumeText,
        jobDescription
      });

      if (response.data.success) {
        setMatchResult(response.data.matchScore);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Error matching resume');
    } finally {
      setLoading(false);
    }
  };

  const getCompatibilityColor = (level) => {
    switch (level) {
      case 'Excellent':
        return '#10b981';
      case 'Good':
        return '#3b82f6';
      case 'Moderate':
        return '#f59e0b';
      default:
        return '#ef4444';
    }
  };

  return (
    <div className="job-matcher">
      <h2>Job Description Matcher</h2>
      <p>Paste a job description to see how well your resume matches</p>

      <form onSubmit={handleSubmit} className="matcher-form">
        <div className="form-group">
          <label htmlFor="jobDesc">Job Description</label>
          <textarea
            id="jobDesc"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
            rows={10}
            disabled={loading}
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="match-button" disabled={!jobDescription || loading}>
          {loading ? 'Analyzing...' : 'Calculate Match Score'}
        </button>
      </form>

      {matchResult && (
        <div className="match-results">
          <div className="match-score-card">
            <div
              className="match-circle"
              style={{ borderColor: getCompatibilityColor(matchResult.compatibilityLevel) }}
            >
              <div className="match-percentage">{matchResult.matchPercentage}%</div>
              <div className="match-label">Match Score</div>
              <div
                className="compatibility-level"
                style={{ color: getCompatibilityColor(matchResult.compatibilityLevel) }}
              >
                {matchResult.compatibilityLevel}
              </div>
            </div>

            <div className="match-summary">
              <h3>Match Summary</h3>
              <div className="summary-item">
                <span>Keywords Matched:</span>
                <strong>{matchResult.matchedKeywordsCount} / {matchResult.totalRequiredKeywords}</strong>
              </div>
              <div className="summary-item">
                <span>Compatibility:</span>
                <strong style={{ color: getCompatibilityColor(matchResult.compatibilityLevel) }}>
                  {matchResult.compatibilityLevel}
                </strong>
              </div>
            </div>
          </div>

          {matchResult.matchedKeywords.length > 0 && (
            <div className="keywords-section">
              <h3>✓ Matched Keywords ({matchResult.matchedKeywords.length})</h3>
              <div className="keywords-list">
                {matchResult.matchedKeywords.map((keyword, idx) => (
                  <span key={idx} className="keyword-tag matched">
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          )}

          {matchResult.missingKeywords.length > 0 && (
            <div className="keywords-section">
              <h3>✗ Missing Keywords ({matchResult.missingKeywords.length})</h3>
              <div className="keywords-list">
                {matchResult.missingKeywords.slice(0, 10).map((keyword, idx) => (
                  <span key={idx} className="keyword-tag missing">
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          )}

          {matchResult.recommendations.length > 0 && (
            <div className="recommendations">
              <h3>📋 Recommendations</h3>
              <ul>
                {matchResult.recommendations.map((rec, idx) => (
                  <li key={idx}>{rec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default JobMatcher;
