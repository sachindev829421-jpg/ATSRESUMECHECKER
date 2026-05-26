import React from 'react';
import './Suggestions.css';

function Suggestions({ analysis, resumeText }) {
  if (!analysis) {
    return (
      <div className="suggestions">
        <p className="no-data">Upload and analyze a resume first to see suggestions</p>
      </div>
    );
  }

  return (
    <div className="suggestions">
      <h2>📋 Personalized Suggestions to Improve Your Resume</h2>

      <div className="suggestions-container">
        {/* ATS Score Status */}
        <div className="suggestion-card priority-high">
          <div className="card-header">
            <span className="priority-badge">HIGH IMPACT</span>
            <h3>ATS Score: {analysis.atsScore}/100</h3>
          </div>
          <div className="card-body">
            {analysis.atsScore >= 80 ? (
              <>
                <p className="status-good">✓ Your resume has excellent ATS compatibility!</p>
                <p>Your resume is well-optimized for automated screening systems. Focus on tailoring it to specific job descriptions.</p>
              </>
            ) : analysis.atsScore >= 60 ? (
              <>
                <p className="status-fair">⚠ Your resume has decent ATS compatibility.</p>
                <p>There's room for improvement. Follow the suggestions below to increase your score.</p>
              </>
            ) : (
              <>
                <p className="status-poor">✗ Your resume needs significant improvements.</p>
                <p>Implement the recommendations below to better optimize for ATS systems.</p>
              </>
            )}
          </div>
        </div>

        {/* Missing Keywords */}
        {analysis.missingKeywords && analysis.missingKeywords.length > 0 && (
          <div className="suggestion-card priority-high">
            <div className="card-header">
              <span className="priority-badge">HIGH IMPACT</span>
              <h3>Keywords to Add ({analysis.missingKeywords.length})</h3>
            </div>
            <div className="card-body">
              <p>These are industry-relevant keywords that could boost your ATS score:</p>
              <div className="keywords-suggestion">
                {analysis.missingKeywords.slice(0, 8).map((keyword, idx) => (
                  <div key={idx} className="keyword-suggestion-item">
                    <span className="add-icon">+</span>
                    <span className="keyword-text">{keyword}</span>
                    <span className="tip">Consider adding to your resume</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Format Issues */}
        {Object.keys(analysis.foundSections || {}).some(s => !analysis.foundSections[s]) && (
          <div className="suggestion-card priority-high">
            <div className="card-header">
              <span className="priority-badge">HIGH IMPACT</span>
              <h3>Missing Resume Sections</h3>
            </div>
            <div className="card-body">
              <p>Add these important sections to your resume:</p>
              <div className="missing-sections">
                {Object.entries(analysis.foundSections || {}).map(([section, found]) => (
                  !found && (
                    <div key={section} className="missing-section-item">
                      <span className="section-name">{section}</span>
                      <span className="status-missing">Missing</span>
                    </div>
                  )
                ))}
              </div>
            </div>
          </div>
        )}

        {/* AI Recommendations */}
        {analysis.recommendations && analysis.recommendations.length > 0 && (
          <div className="suggestion-card priority-medium">
            <div className="card-header">
              <span className="priority-badge">MEDIUM IMPACT</span>
              <h3>Recommended Improvements</h3>
            </div>
            <div className="card-body">
              <ol className="recommendations-list">
                {analysis.recommendations.map((rec, idx) => (
                  <li key={idx}>
                    <div className="recommendation-text">{rec}</div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        {/* Content Quality Tips */}
        <div className="suggestion-card priority-low">
          <div className="card-header">
            <span className="priority-badge">BEST PRACTICE</span>
            <h3>Content Quality Tips</h3>
          </div>
          <div className="card-body tips-list">
            <div className="tip-item">
              <span className="tip-icon">📝</span>
              <div>
                <strong>Use Action Verbs:</strong>
                <p>Start bullet points with strong action verbs like "Developed", "Implemented", "Led", "Improved"</p>
              </div>
            </div>
            <div className="tip-item">
              <span className="tip-icon">📊</span>
              <div>
                <strong>Add Quantifiable Metrics:</strong>
                <p>Include numbers, percentages, and metrics to show your impact (e.g., "Increased sales by 25%")</p>
              </div>
            </div>
            <div className="tip-item">
              <span className="tip-icon">🎯</span>
              <div>
                <strong>Tailor to Job Description:</strong>
                <p>Match keywords from the job posting in your resume to improve match scores</p>
              </div>
            </div>
            <div className="tip-item">
              <span className="tip-icon">✨</span>
              <div>
                <strong>Keep it Concise:</strong>
                <p>Aim for 1-2 pages maximum. Remove outdated or irrelevant information</p>
              </div>
            </div>
            <div className="tip-item">
              <span className="tip-icon">🔤</span>
              <div>
                <strong>Simple Formatting:</strong>
                <p>Avoid complex formatting, tables, and unusual fonts that may confuse ATS systems</p>
              </div>
            </div>
            <div className="tip-item">
              <span className="tip-icon">🏆</span>
              <div>
                <strong>Highlight Skills Section:</strong>
                <p>Create a dedicated skills section with relevant technical and soft skills</p>
              </div>
            </div>
          </div>
        </div>

        {/* Score Breakdown */}
        <div className="suggestion-card priority-low">
          <div className="card-header">
            <span className="priority-badge">REFERENCE</span>
            <h3>Score Breakdown</h3>
          </div>
          <div className="card-body">
            <div className="score-breakdown-detailed">
              <div className="breakdown-item">
                <span className="label">Format & Structure:</span>
                <div className="bar-container">
                  <div className="bar" style={{ width: `${analysis.formatScore}%` }}></div>
                </div>
                <span className="value">{analysis.formatScore}%</span>
              </div>
              <div className="breakdown-item">
                <span className="label">Keyword Optimization:</span>
                <div className="bar-container">
                  <div className="bar" style={{ width: `${analysis.keywordScore}%` }}></div>
                </div>
                <span className="value">{analysis.keywordScore}%</span>
              </div>
              <div className="breakdown-item">
                <span className="label">Overall ATS Score:</span>
                <div className="bar-container">
                  <div className="bar" style={{ width: `${analysis.atsScore}%` }}></div>
                </div>
                <span className="value">{analysis.atsScore}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="suggestion-card next-steps">
          <div className="card-header">
            <span className="priority-badge">ACTION</span>
            <h3>Next Steps</h3>
          </div>
          <div className="card-body">
            <ol className="next-steps-list">
              <li>Review the missing keywords and incorporate them naturally into your resume</li>
              <li>Add any missing sections to make your resume more complete</li>
              <li>Use the Job Matcher tab to compare your resume against specific job descriptions</li>
              <li>Download an updated version of your resume after making changes</li>
              <li>Re-upload to verify your improved ATS score</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Suggestions;
