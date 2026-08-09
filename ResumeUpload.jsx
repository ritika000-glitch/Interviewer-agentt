// components/ResumeUpload.jsx
import React, { useState, useRef } from 'react';
import './ResumeUpload.css';

const ResumeUpload = ({ onStartInterview, isDarkMode }) => {
  const [candidateName, setCandidateName] = useState('');
  const [resumeFile, setResumeFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      setResumeFile(file);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setResumeFile(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleSubmit = () => {
    if (!candidateName.trim() || !resumeFile) {
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      const resumeText = `
        ${candidateName}
        React Developer with 5 years experience
        Skills: React, TypeScript, Node.js, GraphQL
        Projects: E-commerce platform, Dashboard, Mobile app
      `;
      onStartInterview({ name: candidateName, resume: resumeText });
      setIsProcessing(false);
    }, 1800);
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="upload-wrapper">
      <div className={`upload-card ${isDarkMode ? 'dark' : 'light'}`}>
        <div className="upload-header">
          <h1 className={`upload-title ${isDarkMode ? 'dark' : 'light'}`}>
            🎤 AI Interview Simulator
          </h1>
          <p className={`upload-subtitle ${isDarkMode ? 'dark' : 'light'}`}>
            Practice with your intelligent Interview Agent to improve your communication skills
          </p>
        </div>

        <div className="form-group">
          <label className={`form-label ${isDarkMode ? 'dark' : 'light'}`}>
            Full Name
          </label>
          <input
            type="text"
            className={`name-input ${isDarkMode ? 'dark' : 'light'}`}
            placeholder="Enter your full name"
            value={candidateName}
            onChange={(e) => setCandidateName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className={`form-label ${isDarkMode ? 'dark' : 'light'}`}>
            Upload Resume
          </label>
          <div
            className={`drop-zone ${isDragging ? 'dragging' : ''} ${isDarkMode ? 'dark' : 'light'}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleFileDrop}
            onClick={openFileDialog}
          >
            <input
              ref={fileInputRef}
              type="file"
              className="hidden-input"
              accept=".pdf,.docx,.txt"
              onChange={handleFileSelect}
            />
            <div className="drop-content">
              <div className={`upload-icon-wrapper ${isDarkMode ? 'dark' : 'light'}`}>
                <span className="upload-icon">📄</span>
              </div>
              <p className={`drop-main-text ${isDarkMode ? 'dark' : 'light'}`}>
                {resumeFile ? resumeFile.name : 'Drop your resume here'}
              </p>
              <p className={`drop-sub-text ${isDarkMode ? 'dark' : 'light'}`}>
                {resumeFile 
                  ? `Size: ${(resumeFile.size / 1024).toFixed(1)} KB` 
                  : 'Supported: PDF, DOCX, TXT (Max 5MB)'
                }
              </p>
            </div>
          </div>
        </div>

        <button
          className={`start-btn ${isDarkMode ? 'dark' : 'light'}`}
          onClick={handleSubmit}
          disabled={!candidateName.trim() || !resumeFile || isProcessing}
        >
          {isProcessing ? (
            <span className={`btn-loader ${isDarkMode ? 'dark' : 'light'}`}></span>
          ) : (
            '🚀 Begin Interview'
          )}
        </button>
      </div>
    </div>
  );
};

export default ResumeUpload;