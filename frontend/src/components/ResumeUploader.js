import React, { useState } from 'react';
import axios from 'axios';
import './ResumeUploader.css';

function ResumeUploader({ onAnalysisComplete }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a file');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('resume', file);

      const response = await axios.post('/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.data.success) {
        onAnalysisComplete(response.data.resumeText, response.data.analysis);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Error uploading file');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resume-uploader">
      <h2>Upload Your Resume</h2>
      <p>Upload your resume in PDF or DOCX format to get started</p>

      <form onSubmit={handleSubmit}>
        <div
          className={`drop-zone ${dragActive ? 'active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="drop-zone-content">
            <div className="upload-icon">📁</div>
            <h3>Drag and drop your resume here</h3>
            <p>or</p>
            <input
              type="file"
              id="file-input"
              accept=".pdf,.docx"
              onChange={handleFileChange}
              disabled={loading}
              className="hidden-file-input"
            />
            <label htmlFor="file-input" className="file-input-label">
              <span>Browse Files</span>
            </label>
            <p className="file-types">Supported formats: PDF, DOCX</p>
          </div>
        </div>

        {file && (
          <div className="file-info">
            <p>📄 Selected: <strong>{file.name}</strong></p>
          </div>
        )}

        {error && <div className="error-message">{error}</div>}

        <button
          type="submit"
          className="submit-button"
          disabled={!file || loading}
        >
          {loading ? 'Analyzing...' : 'Analyze Resume'}
        </button>
      </form>
    </div>
  );
}

export default ResumeUploader;
