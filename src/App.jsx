import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import AuthPage from './components/AuthPage'
import HomePage from './components/HomePage'
import SubjectPage from './components/SubjectPage'
import LearningPath from './components/LearningPath'
import Quiz from './components/Quiz'
import Simulation from './components/Simulation'
import Games from './components/Games'
import Leaderboard from './components/Leaderboard'
import AvatarShop from './components/AvatarShop'
import TeacherDashboard from './components/TeacherDashboard'
import StudentAssignments from './components/StudentAssignments'
import ChessELoSelection from './components/ChessELoSelection'
import ChessBotSelection from './components/ChessBotSelection'
import ChessGame from './components/ChessGame'
import Profile from './components/Profile'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [theme, setTheme] = useState('light')
  const [currentSubject, setCurrentSubject] = useState(null)

  useEffect(() => {
    // Load user and theme from localStorage
    const savedUser = localStorage.getItem('user')
    const savedTheme = localStorage.getItem('theme') || 'light'
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setTheme(savedTheme)
    document.documentElement.setAttribute('data-theme', savedTheme)
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  const setSubject = (subject) => {
    setCurrentSubject(subject)
    document.documentElement.setAttribute('data-subject', subject || '')
  }

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route 
            path="/login" 
            element={
              user ? <Navigate to="/home" /> : 
              <AuthPage onLogin={handleLogin} theme={theme} toggleTheme={toggleTheme} />
            } 
          />
          <Route 
            path="/home" 
            element={
              user ? 
              (user.role === 'teacher' ? 
                <Navigate to="/teacher/dashboard" /> :
                <HomePage 
                  user={user} 
                  onLogout={handleLogout} 
                  theme={theme} 
                  toggleTheme={toggleTheme}
                  setSubject={setSubject}
                />
              ) : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/teacher/dashboard" 
            element={
              user && user.role === 'teacher' ? 
              <TeacherDashboard 
                user={user} 
                onLogout={handleLogout} 
                theme={theme} 
                toggleTheme={toggleTheme}
              /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/assignments" 
            element={
              user && user.role === 'student' ? 
              <StudentAssignments 
                user={user} 
                theme={theme} 
                toggleTheme={toggleTheme}
              /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/subject/:subjectName" 
            element={
              user ? 
              <SubjectPage 
                user={user} 
                theme={theme} 
                toggleTheme={toggleTheme}
                setSubject={setSubject}
              /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/subject/:subjectName/learning-path" 
            element={
              user ? 
              <LearningPath 
                theme={theme} 
                toggleTheme={toggleTheme}
                setSubject={setSubject}
              /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/subject/:subjectName/quiz" 
            element={
              user ? 
              <Quiz 
                theme={theme} 
                toggleTheme={toggleTheme}
                setSubject={setSubject}
                user={user}
              /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/subject/:subjectName/games" 
            element={
              user ? 
              <Games 
                theme={theme} 
                toggleTheme={toggleTheme}
                setSubject={setSubject}
                user={user}
              /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/subject/:subjectName/leaderboard" 
            element={
              user ? 
              <Leaderboard 
                theme={theme} 
                toggleTheme={toggleTheme}
                setSubject={setSubject}
                user={user}
              /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/subject/:subjectName/simulation" 
            element={
              user ? 
              <Simulation 
                theme={theme} 
                toggleTheme={toggleTheme}
                setSubject={setSubject}
              /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/avatar-shop" 
            element={
              user ? 
              <AvatarShop 
                user={user}
                theme={theme} 
                toggleTheme={toggleTheme}
              /> : 
              <Navigate to="/login" />
            }
          />
          <Route 
            path="/profile" 
            element={
              user ? 
              <Profile 
                user={user}
                theme={theme} 
                toggleTheme={toggleTheme}
              /> : 
              <Navigate to="/login" />
            }
          />
          <Route 
            path="/chess" 
            element={
              user ? 
              <ChessELoSelection 
                theme={theme} 
                toggleTheme={toggleTheme}
              /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/chess/bots/:elo" 
            element={
              user ? 
              <ChessBotSelection 
                theme={theme} 
                toggleTheme={toggleTheme}
              /> : 
              <Navigate to="/login" />
            } 
          />
          <Route 
            path="/chess/game/:elo/:botId" 
            element={
              user ? 
              <ChessGame 
                theme={theme} 
                toggleTheme={toggleTheme}
              /> : 
              <Navigate to="/login" />
            } 
          />
          <Route path="/" element={<Navigate to={user ? "/home" : "/login"} />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
