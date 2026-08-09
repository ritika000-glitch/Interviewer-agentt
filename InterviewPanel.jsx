// components/InterviewPanel.jsx
import React, { useState, useEffect, useRef } from 'react';
import './InterviewPanel.css';

const InterviewPanel = ({ resumeData, onComplete, isDarkMode }) => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [status, setStatus] = useState('idle');
  const [transcript, setTranscript] = useState('');
  const [aiFeedback, setAiFeedback] = useState(null);
  const [isInterviewDone, setIsInterviewDone] = useState(false);
  const [interviewRating, setInterviewRating] = useState(null);
  
  const speechSynth = useRef(window.speechSynthesis);
  const recognition = useRef(null);
  const transcriptBuffer = useRef('');

  const questionBank = [
    {
      category: 'Background',
      question: `Welcome ${resumeData.name}. Please tell me about your professional background.`,
      followUp: 'What specific projects are you most proud of?'
    },
    {
      category: 'Technical Skills',
      question: 'Walk me through your approach to building a scalable React application.',
      followUp: 'How do you handle state management?'
    },
    {
      category: 'Problem Solving',
      question: 'Describe a challenging technical problem you solved.',
      followUp: 'What alternative solutions did you consider?'
    },
    {
      category: 'Communication',
      question: 'How do you explain complex concepts to non-technical team members?',
      followUp: 'Can you provide a specific example?'
    },
    {
      category: 'Leadership',
      question: 'Tell me about a time you led a team or mentored others.',
      followUp: 'How did you handle conflicts?'
    }
  ];

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognition.current = new SR();
      recognition.current.lang = 'en-US';
      recognition.current.interimResults = true;
      recognition.current.continuous = false;

      recognition.current.onresult = (event) => {
        let final = '';
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            final += event.results[i][0].transcript;
          } else {
            interim += event.results[i][0].transcript;
          }
        }
        const newText = final || interim;
        if (newText) {
          transcriptBuffer.current = newText;
          setTranscript(newText);
        }
      };

      recognition.current.onend = () => {
        setStatus('idle');
        if (transcriptBuffer.current && !aiFeedback) {
          processResponse(transcriptBuffer.current);
        }
      };

      recognition.current.onerror = () => {
        setStatus('idle');
      };
    }

    setTimeout(() => startInterview(), 800);
    return () => {
      speechSynth.current?.cancel();
      recognition.current?.stop();
    };
  }, []);

  const startInterview = () => {
    speakQuestion(0);
  };

  const speakQuestion = (index) => {
    if (index >= questionBank.length) {
      completeInterview();
      return;
    }

    setCurrentQIndex(index);
    const q = questionBank[index];
    const fullText = `${q.question} ${q.followUp}`;
    speakText(fullText);
  };

  const speakText = (text) => {
    setStatus('speaking');
    speechSynth.current?.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.85;
    utterance.pitch = 1.05;
    utterance.volume = 1;
    
    utterance.onend = () => {
      setStatus('idle');
      setTimeout(() => startListening(), 400);
    };
    
    utterance.onerror = () => {
      setStatus('idle');
    };
    
    speechSynth.current.speak(utterance);
  };

  const startListening = () => {
    if (status === 'listening' || status === 'speaking' || aiFeedback) return;
    
    setStatus('listening');
    transcriptBuffer.current = '';
    setTranscript('');
    recognition.current?.start();
  };

  const stopListening = () => {
    recognition.current?.stop();
    setStatus('idle');
  };

  const processResponse = (text) => {
    if (!text.trim()) return;
    
    setStatus('processing');
    setAiFeedback(null);
    
    setTimeout(() => {
      const feedbacks = [
        'Excellent response. Your communication is clear and structured.',
        'Good answer. Consider providing more specific examples.',
        'Well articulated. Strong knowledge demonstrated.',
        'Great explanation. You simplify complex topics well.',
        'Strong response with practical insights.'
      ];
      const feedback = feedbacks[Math.floor(Math.random() * feedbacks.length)];
      setAiFeedback(feedback);
      
      speakText(`Thank you. ${feedback}`);
      
      setTimeout(() => {
        setAiFeedback(null);
        setStatus('idle');
        setTranscript('');
        transcriptBuffer.current = '';
        speakQuestion(currentQIndex + 1);
      }, 2800);
    }, 1500);
  };

  const completeInterview = () => {
    setIsInterviewDone(true);
    const rating = Math.floor(Math.random() * 30) + 70;
    setInterviewRating(rating);
    speakText(`Thank you ${resumeData.name}. Interview complete.`);
  };

  const handleManualSubmit = () => {
    if (transcript.trim()) {
      stopListening();
      processResponse(transcript);
    }
  };

  const handleRetry = () => {
    if (status === 'idle' && !aiFeedback) {
      startListening();
    }
  };

  const handleSkip = () => {
    if (status === 'speaking') {
      speechSynth.current?.cancel();
    }
    stopListening();
    setAiFeedback(null);
    setStatus('idle');
    setTranscript('');
    transcriptBuffer.current = '';
    speakQuestion(currentQIndex + 1);
  };

  const handleEndSession = () => {
    speechSynth.current?.cancel();
    recognition.current?.stop();
    onComplete();
  };

  if (isInterviewDone) {
    return (
      <div className="panel-container">
        <div className={`panel-card complete-card ${isDarkMode ? 'dark' : 'light'}`}>
          <div className="complete-icon">🏆</div>
          <h2 className={`complete-heading ${isDarkMode ? 'dark' : 'light'}`}>
            Interview Complete!
          </h2>
          
          <div className={`rating-section ${isDarkMode ? 'dark' : 'light'}`}>
            <div className="rating-circle">
              <span className="rating-number">{interviewRating}</span>
              <span className="rating-label">/100</span>
            </div>
            <p className={`rating-text ${isDarkMode ? 'dark' : 'light'}`}>
              {interviewRating >= 90 ? '🌟 Outstanding!' :
               interviewRating >= 80 ? '⭐ Excellent!' :
               interviewRating >= 70 ? '👍 Good!' :
               '💪 Keep Practicing!'}
            </p>
            <div className="rating-bars">
              <div className="rating-bar">
                <span className="bar-label">Communication</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${Math.floor(interviewRating * 0.95)}%` }}></div>
                </div>
              </div>
              <div className="rating-bar">
                <span className="bar-label">Technical Knowledge</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${Math.floor(interviewRating * 0.9)}%` }}></div>
                </div>
              </div>
              <div className="rating-bar">
                <span className="bar-label">Clarity & Structure</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${Math.floor(interviewRating * 0.92)}%` }}></div>
                </div>
              </div>
              <div className="rating-bar">
                <span className="bar-label">Confidence</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${Math.floor(interviewRating * 0.88)}%` }}></div>
                </div>
              </div>
            </div>
          </div>
          
          <button className={`restart-btn ${isDarkMode ? 'dark' : 'light'}`} onClick={onComplete}>
            🔄 Practice Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="panel-container">
      <div className={`panel-card ${isDarkMode ? 'dark' : 'light'}`}>
        <div className="panel-header">
          <div className="header-info">
            <span className={`interviewer-label ${isDarkMode ? 'dark' : 'light'}`}>
              🎙️ Interview Agent
            </span>
            <span className={`candidate-label ${isDarkMode ? 'dark' : 'light'}`}>
              👤 {resumeData.name}
            </span>
          </div>
          <button className={`end-session-btn ${isDarkMode ? 'dark' : 'light'}`} onClick={handleEndSession}>
            ✕ End
          </button>
        </div>

        <div className="status-section">
          <div className={`status-indicator ${isDarkMode ? 'dark' : 'light'}`}>
            <span className={`indicator-dot ${status}`}></span>
            <span className={`indicator-text ${isDarkMode ? 'dark' : 'light'}`}>
              {status === 'speaking' ? 'Interview Agent is speaking...' :
               status === 'listening' ? '🎤 Listening... Speak now' :
               status === 'processing' ? '⏳ Analyzing...' :
               'Ready'}
            </span>
          </div>
        </div>

        <div className="progress-section">
          <span className={`progress-label ${isDarkMode ? 'dark' : 'light'}`}>
            Question {currentQIndex + 1} of {questionBank.length}
          </span>
          <div className="progress-track">
            <div 
              className="progress-bar-fill"
              style={{ width: `${((currentQIndex + 1) / questionBank.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className={`question-display ${isDarkMode ? 'dark' : 'light'}`}>
          <span className={`category-tag ${isDarkMode ? 'dark' : 'light'}`}>
            {questionBank[currentQIndex]?.category}
          </span>
          <p className={`question-text ${isDarkMode ? 'dark' : 'light'}`}>
            {questionBank[currentQIndex]?.question}
          </p>
          <p className={`followup-text ${isDarkMode ? 'dark' : 'light'}`}>
            💡 {questionBank[currentQIndex]?.followUp}
          </p>
        </div>

        <div className="response-area">
          <div className={`transcript-display ${isDarkMode ? 'dark' : 'light'}`}>
            <div className="transcript-header">
              <span className={`transcript-title ${isDarkMode ? 'dark' : 'light'}`}>
                Your Response
              </span>
              {status === 'listening' && (
                <span className="recording-badge">
                  <span className="recording-dot"></span>
                  Recording...
                </span>
              )}
            </div>
            <div className={`transcript-content ${isDarkMode ? 'dark' : 'light'}`}>
              {transcript || (status === 'listening' ? '🎤 Speak now...' : 'Click Speak or type below')}
            </div>
          </div>

          <div className="action-grid">
            <button 
              className={`action-btn mic-action ${isDarkMode ? 'dark' : 'light'}`}
              onClick={startListening}
              disabled={status === 'speaking' || status === 'listening' || status === 'processing' || aiFeedback}
            >
              🎤 Speak
            </button>
            <button 
              className={`action-btn stop-action ${isDarkMode ? 'dark' : 'light'}`}
              onClick={stopListening}
              disabled={status !== 'listening'}
            >
              ⏹ Stop
            </button>
            <button 
              className={`action-btn submit-action ${isDarkMode ? 'dark' : 'light'}`}
              onClick={handleManualSubmit}
              disabled={!transcript.trim() || status === 'speaking' || status === 'listening' || status === 'processing' || aiFeedback}
            >
              📤 Submit
            </button>
          </div>

          <div className="input-row">
            <input
              type="text"
              className={`manual-input-field ${isDarkMode ? 'dark' : 'light'}`}
              placeholder="Or type your answer here..."
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              disabled={status === 'speaking' || status === 'listening' || status === 'processing' || aiFeedback}
              onKeyPress={(e) => e.key === 'Enter' && handleManualSubmit()}
            />
          </div>

          {aiFeedback && (
            <div className={`feedback-banner ${isDarkMode ? 'dark' : 'light'}`}>
              <span className="feedback-icon">🤖</span>
              <div className="feedback-body">
                <p className={`feedback-message ${isDarkMode ? 'dark' : 'light'}`}>
                  {aiFeedback}
                </p>
              </div>
            </div>
          )}

          <div className="controls-row">
            <button 
              className={`control-btn skip-control ${isDarkMode ? 'dark' : 'light'}`}
              onClick={handleSkip}
              disabled={status === 'listening' || status === 'processing' || aiFeedback}
            >
              ⏭ Skip Question
            </button>
            <button 
              className={`control-btn retry-control ${isDarkMode ? 'dark' : 'light'}`}
              onClick={handleRetry}
              disabled={status === 'speaking' || status === 'listening' || status === 'processing' || aiFeedback}
            >
              🔄 Retry Listening
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewPanel;