import { useState } from 'react'
import './AuthPage.css'

function AuthPage({ onLogin, theme, toggleTheme }) {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    grade: '',
    role: 'student'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isLogin) {
      // Simple login - in real app, validate against database
      const savedUsers = JSON.parse(localStorage.getItem('users') || '[]')
      const user = savedUsers.find(
        u => (u.username === formData.username || u.email === formData.username) && 
        u.password === formData.password
      )
      if (user) {
        onLogin({ username: user.username, email: user.email, grade: user.grade, role: user.role || 'student' })
      } else {
        alert('Invalid credentials')
      }
    } else {
      // Sign up
      if (!formData.username || !formData.email || !formData.password) {
        alert('Please fill all required fields')
        return
      }
      // Grade is only required for students
      if (formData.role === 'student' && !formData.grade) {
        alert('Please select a grade level')
        return
      }
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      if (users.find(u => u.email === formData.email || u.username === formData.username)) {
        alert('User already exists')
        return
      }
      const newUser = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        grade: formData.grade || null,
        role: formData.role || 'student'
      }
      users.push(newUser)
      localStorage.setItem('users', JSON.stringify(users))
      
      // Initialize user data - students get game data, teachers get assignment data
      const userKey = `user-${newUser.username}`
      if (formData.role === 'teacher') {
        const teacherData = {
          assignments: []
        }
        localStorage.setItem(userKey, JSON.stringify(teacherData))
      } else {
        const userData = {
          mathPoints: 0,
          readingPoints: 0,
          sciencePoints: 0,
          mathRank: { tier: 'Dirt', points: 0, color: '#8B4513' },
          readingRank: { tier: 'Dirt', points: 0, color: '#8B4513' },
          scienceRank: { tier: 'Dirt', points: 0, color: '#8B4513' },
          coins: 0,
          avatar: 'default',
          unlockedAvatars: ['default'],
          assignments: [],
          classes: []
        }
        localStorage.setItem(userKey, JSON.stringify(userData))
      }
      
      onLogin({ username: newUser.username, email: newUser.email, grade: newUser.grade, role: newUser.role })
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="auth-page">
      <div className="auth-header">
        <h1 className="auth-logo">LearnHub</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
      <div className="auth-container">
        <div className="auth-card">
          <h2>{isLogin ? 'Welcome Back!' : 'Create Account'}</h2>
          <p className="auth-subtitle">
            {isLogin ? 'Sign in to continue learning' : 'Start your learning journey'}
          </p>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
            {!isLogin && (
              <>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Role</label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                  >
                    <option value="student">Student</option>
                    <option value="teacher">Teacher</option>
                  </select>
                </div>
                {formData.role === 'student' && (
                  <div className="form-group">
                    <label>Grade Level</label>
                    <select
                      name="grade"
                      value={formData.grade}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Grade</option>
                      <option value="6">6th Grade</option>
                      <option value="7">7th Grade</option>
                      <option value="8">8th Grade</option>
                      <option value="9">9th Grade</option>
                      <option value="10">10th Grade</option>
                      <option value="11">11th Grade</option>
                      <option value="12">12th Grade</option>
                    </select>
                  </div>
                )}
              </>
            )}
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn btn-large" style={{ width: '100%' }}>
              {isLogin ? 'Sign In' : 'Sign Up'}
            </button>
          </form>
          <p className="auth-switch">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              className="link-btn"
              onClick={() => {
                setIsLogin(!isLogin)
                setFormData({ username: '', email: '', password: '', grade: '', role: 'student' })
              }}
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default AuthPage
