import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getRankInfo, formatRank } from '../utils/ranking'
import JoinClass from './JoinClass'
import Tutorial from './Tutorial'
import './HomePage.css'

const AVATARS = {
  'default': '👤',
  'student': '🎓',
  'scientist': '👨‍🔬',
  'teacher': '👩‍🏫',
  'astronaut': '👨‍🚀',
  'ninja': '🥷',
  'wizard': '🧙',
  'robot': '🤖',
  'alien': '👽',
  'superhero': '🦸',
  'dragon': '🐉',
  'unicorn': '🦄',
  'phoenix': '🔥',
  'crown': '👑',
  'trophy': '🏆'
}

function HomePage({ user, onLogout, theme, toggleTheme, setSubject }) {
  const navigate = useNavigate()
  const [subjectRanks, setSubjectRanks] = useState({})
  const [avatar, setAvatar] = useState('default')
  const [coins, setCoins] = useState(0)
  const [showJoinClass, setShowJoinClass] = useState(false)
  const [showTutorial, setShowTutorial] = useState(false)

  useEffect(() => {
    // Load ranks for all subjects
    if (user && user.username) {
      try {
        const userKey = `user-${user.username}`
        const userData = JSON.parse(localStorage.getItem(userKey) || '{}')
        const ranks = {}
        ['math', 'reading', 'science'].forEach(subject => {
          const points = userData[`${subject}Points`] || 0
          try {
            ranks[subject] = getRankInfo(points)
          } catch (error) {
            console.error(`Error getting rank for ${subject}:`, error)
            ranks[subject] = { tier: 'Dirt', subtier: null, points: 0, color: '#8B4513', progress: 0, nextTier: 'Stone', pointsToNext: 100 }
          }
        })
        setSubjectRanks(ranks)
        setAvatar(userData.avatar || 'default')
        setCoins(userData.coins || 0)

        // Show tutorial on first visit
        if (!userData.tutorialShown) {
          setShowTutorial(true)
        }
      } catch (error) {
        console.error('Error loading ranks:', error)
        setSubjectRanks({})
      }
    }
  }, [user])

  const handleSubjectClick = (subject) => {
    setSubject(subject)
    navigate(`/subject/${subject}`)
  }

  const subjects = [
    { name: 'math', title: 'Mathematics', description: 'Explore algebra, geometry, and more', icon: '📐' },
    { name: 'reading', title: 'Reading', description: 'Improve comprehension and vocabulary', icon: '📚' },
    { name: 'science', title: 'Science', description: 'Discover physics, chemistry, and biology', icon: '🔬' }
  ]

  // Show teacher dashboard link or student assignments
  if (user?.role === 'teacher') {
    return (
      <div className="home-page">
        <div className="container">
          <div className="redirect-message">
            <h2>Welcome, Teacher {user.username}!</h2>
            <p>Redirecting to Teacher Dashboard...</p>
            <button className="btn" onClick={() => navigate('/teacher/dashboard')}>
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="home-page">
      <header className="header">
        <div className="header-left">
          <div className="avatar-header" onClick={() => navigate('/avatar-shop')} title="Avatar Shop">
            <span className="avatar-display">{AVATARS[avatar] || '👤'}</span>
          </div>
          <div>
            <h1 className="logo">LearnHub</h1>
            <span className="user-greeting">Welcome, {user?.username}!</span>
            {user?.grade && <span className="user-grade">Grade {user.grade}</span>}
          </div>
        </div>
        <div className="header-actions">
          <div className="coins-header">💰 {coins}</div>
          <button className="btn btn-secondary" onClick={() => navigate('/profile')}>
            👤 Profile
          </button>
          <button className="btn btn-secondary" onClick={() => setShowTutorial(true)}>
            ❓ Tutorial
          </button>
          <button className="btn btn-secondary" onClick={() => setShowJoinClass(true)}>
            🎓 Join Class
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/assignments')}>
            📋 Assignments
          </button>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </div>
      </header>
      
      <div className="container">
        <h1 className="page-title">Choose Your Subject</h1>
        <p className="page-subtitle">Select a subject to start learning</p>
        
        <div className="subjects-grid">
          {subjects.map(subject => {
            const rank = subjectRanks[subject.name]
            return (
            <div
              key={subject.name}
              className={`subject-card subject-${subject.name}`}
              onClick={() => handleSubjectClick(subject.name)}
            >
              <div className="subject-icon">{subject.icon}</div>
              <h3>{subject.title}</h3>
              <p>{subject.description}</p>
              {rank && rank.tier && (
                <div className="subject-rank">
                  <span className="rank-label">Rank:</span>
                  <span className="rank-value" style={{ color: rank.color || '#8B4513' }}>
                    {(() => {
                      try {
                        return formatRank(rank)
                      } catch (e) {
                        return rank.tier || 'Dirt'
                      }
                    })()}
                  </span>
                </div>
              )}
            </div>
          )})}
          
          <div
            className="subject-card subject-chess"
            onClick={() => navigate('/chess')}
          >
            <div className="subject-icon">♟️</div>
            <h3>Chess</h3>
            <p>Play against AI opponents of varying skill levels</p>
          </div>
        </div>
      </div>
      {showJoinClass && (
        <JoinClass 
          user={user} 
          onClose={() => setShowJoinClass(false)}
          onJoin={() => {
            // Refresh any class-related data if needed
          }}
        />
      )}
      {showTutorial && (
        <Tutorial 
          user={user} 
          onClose={() => setShowTutorial(false)}
          theme={theme}
        />
      )}
    </div>
  )
}

export default HomePage
