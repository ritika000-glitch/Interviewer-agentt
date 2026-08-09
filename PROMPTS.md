# PROMPTS.md - Interview Agent

## 🎯 Project Goal
Build a professional AI-powered Interview Agent with voice interview capabilities.

## 📋 Core Features

### 1. App Setup
- React app "Interview Agent"
- Dark/Light mode toggle
- Full-screen responsive design
- Professional gradient backgrounds

### 2. Components

#### Navbar
- Brand: 🎯 Interview Agent
- Links: Home, Dashboard, Resources, Start Practice
- Theme toggle button (☀️/🌙)
- Mobile hamburger menu
- Glassmorphism style

#### Resume Upload
- Full name input field
- Drag & drop file upload (PDF, DOCX, TXT)
- File name and size display
- "Begin Interview" button with loading state
- Dark/light theme support

#### Interview Panel
Features:
- Web Speech API (speak questions, listen to answers)
- 5 questions: Background, Technical, Problem Solving, Communication, Leadership
- Status: Ready | Speaking | Listening | Processing
- Progress bar
- Transcript display
- AI feedback after each response
- Rating system (out of 100)

Buttons:
- 🎤 Speak (Start recording)
- ⏹ Stop (Stop recording)
- 📤 Submit (Submit typed response)
- ⏭ Skip Question
- 🔄 Retry Listening

Manual input field for typing answers.

#### Rating System
- Rating circle: Score/100
- Performance message: Outstanding/Excellent/Good/Keep Practicing
- 4 rating bars: Communication, Technical Knowledge, Clarity & Structure, Confidence
- "Practice Again" button

### 3. Themes

**Dark Mode**
- Background: #0a0e1a (radial gradient)
- Card: rgba(255,255,255,0.04)
- Text: #ccd6f6 / #8892b0
- Accent: #667eea → #764ba2

**Light Mode**
- Background: #fff5f7 (linear gradient)
- Card: rgba(255,255,255,0.85)
- Text: #4a2c36 / #6b4c5a
- Accent: #ff6b8a → #ff8a9e

### 4. Button Colors

| Button | Dark Mode | Light Mode |
|--------|-----------|------------|
| Speak | Green gradient | Pink gradient |
| Stop | Red | Red |
| Submit | Purple gradient | Pink gradient |
| Skip | Semi-transparent white | Pink transparent |
| Retry | Blue transparent | Pink transparent |

### 5. Technical Details

**APIs Used**
- Web Speech API (SpeechRecognition)
- Web Speech API (SpeechSynthesis)

**Browser Support**
- Chrome (Recommended)
- Edge, Safari, Firefox (Limited)

**File Structure**