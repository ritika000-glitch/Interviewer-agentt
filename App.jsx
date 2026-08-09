// App.jsx
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ResumeUpload from './components/ResumeUpload';
import InterviewPanel from './components/InterviewPanel';
import './App.css';

const App = () => {
  const [resumeData, setResumeData] = useState(null);
  const [isInterviewActive, setIsInterviewActive] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    document.body.className = isDarkMode ? 'dark-mode' : 'light-mode';
  }, [isDarkMode]);

  const handleStartInterview = (data) => {
    setResumeData(data);
    setIsInterviewActive(true);
  };

  const handleEndInterview = () => {
    setIsInterviewActive(false);
    setResumeData(null);
  };

  return (
    <div className={`app-container ${isDarkMode ? 'dark' : 'light'}`}>
      <Navbar 
        isDarkMode={isDarkMode} 
        setIsDarkMode={setIsDarkMode} 
      />
      <main className="main-wrapper">
        {!isInterviewActive ? (
          <ResumeUpload 
            onStartInterview={handleStartInterview} 
            isDarkMode={isDarkMode}
          />
        ) : (
          <InterviewPanel 
            resumeData={resumeData} 
            onComplete={handleEndInterview} 
            isDarkMode={isDarkMode}
          />
        )}
      </main>
    </div>
  );
};

export default App;