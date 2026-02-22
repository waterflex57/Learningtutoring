import { useNavigate, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import './SubjectPage.css'

function SubjectPage({ theme, toggleTheme, setSubject }) {
  const navigate = useNavigate()
  const { subjectName } = useParams()

  useEffect(() => {
    setSubject(subjectName)
  }, [subjectName, setSubject])

  const subjectInfo = {
    math: { title: 'Mathematics', icon: '📐', color: '#3b82f6' },
    reading: { title: 'Reading', icon: '📚', color: '#ef4444' },
    science: { title: 'Science', icon: '🔬', color: '#10b981' }
  }

  const info = subjectInfo[subjectName] || subjectInfo.math

  const menuItems = [
    {
      title: 'Learning Path',
      description: 'Follow a structured curriculum',
      icon: '🎯',
      path: `/subject/${subjectName}/learning-path`
    },
    {
      title: 'Quiz',
      description: 'Test your knowledge and earn points',
      icon: '✏️',
      path: `/subject/${subjectName}/quiz`
    },
    {
      title: 'Games',
      description: 'Play fun games to earn points',
      icon: '🎮',
      path: `/subject/${subjectName}/games`
    },
    {
      title: 'Leaderboard',
      description: 'See how you rank',
      icon: '🏆',
      path: `/subject/${subjectName}/leaderboard`
    },
    ...(subjectName !== 'reading' ? [{
      title: subjectName === 'math' ? 'Graph Explorer' : 'Science Simulation',
      description: subjectName === 'math' ? 'Interactive graphing tool' : 'Explore scientific concepts',
      icon: subjectName === 'math' ? '📊' : '🧪',
      path: `/subject/${subjectName}/simulation`
    }] : [])
  ]

  return (
    <div className="subject-page">
      <header className="header">
        <div className="header-left">
          <button className="back-btn" onClick={() => {
            setSubject(null)
            navigate('/home')
          }}>
            ← Back to Home
          </button>
        </div>
        <div className="header-actions">
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>
        </div>
      </header>

      <div className="container">
        <div className="subject-header">
          <span className="subject-icon-large">{info.icon}</span>
          <h1 className="page-title">{info.title}</h1>
        </div>
        <p className="page-subtitle">Choose an activity to begin</p>

        <div className="menu-grid">
          {menuItems.map((item, index) => (
            <div
              key={index}
              className="menu-card"
              onClick={() => navigate(item.path)}
            >
              <div className="menu-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SubjectPage
