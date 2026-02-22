import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getRankInfo, formatRank } from '../utils/ranking'
import './Profile.css'

function Profile({ user, theme, toggleTheme }) {
  const navigate = useNavigate()
  const [userData, setUserData] = useState(null)
  const [subjectRanks, setSubjectRanks] = useState({})

  useEffect(() => {
    if (user && user.username) {
      try {
        const userKey = `user-${user.username}`
        const data = JSON.parse(localStorage.getItem(userKey) || '{}')
        setUserData(data)
        
        const ranks = {}
        ['math', 'reading', 'science'].forEach(subject => {
          const points = data[`${subject}Points`] || 0
          try {
            ranks[subject] = getRankInfo(points)
          } catch (error) {
            ranks[subject] = { tier: 'Dirt', subtier: null, points: 0, color: '#8B4513' }
          }
        })
        setSubjectRanks(ranks)
      } catch (error) {
        console.error('Error loading profile data:', error)
      }
    }
  }, [user])

  if (!userData) {
    return (
      <div className="profile-page">
        <div className="container">
          <p>Loading profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="profile-page">
      <header className="header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate('/home')}>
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
        <div className="profile-header">
          <h1 className="page-title">My Profile</h1>
          <div className="profile-info-card">
            <h2>About Me</h2>
            <div className="profile-details">
              <div className="profile-item">
                <span className="profile-label">Username:</span>
                <span className="profile-value">{user.username}</span>
              </div>
              {user.grade && (
                <div className="profile-item">
                  <span className="profile-label">Grade:</span>
                  <span className="profile-value">Grade {user.grade}</span>
                </div>
              )}
              <div className="profile-item">
                <span className="profile-label">Email:</span>
                <span className="profile-value">{user.email}</span>
              </div>
              <div className="profile-item highlight">
                <span className="profile-label">🎻 Violin:</span>
                <span className="profile-value">Playing since 4th grade</span>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-stats">
          <h2>My Statistics</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">💰</div>
              <div className="stat-label">Total Coins</div>
              <div className="stat-value">{userData.coins || 0}</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📐</div>
              <div className="stat-label">Math Points</div>
              <div className="stat-value">{userData.mathPoints || 0}</div>
              {subjectRanks.math && (
                <div className="stat-rank" style={{ color: subjectRanks.math.color }}>
                  {formatRank(subjectRanks.math)}
                </div>
              )}
            </div>
            <div className="stat-card">
              <div className="stat-icon">📚</div>
              <div className="stat-label">Reading Points</div>
              <div className="stat-value">{userData.readingPoints || 0}</div>
              {subjectRanks.reading && (
                <div className="stat-rank" style={{ color: subjectRanks.reading.color }}>
                  {formatRank(subjectRanks.reading)}
                </div>
              )}
            </div>
            <div className="stat-card">
              <div className="stat-icon">🔬</div>
              <div className="stat-label">Science Points</div>
              <div className="stat-value">{userData.sciencePoints || 0}</div>
              {subjectRanks.science && (
                <div className="stat-rank" style={{ color: subjectRanks.science.color }}>
                  {formatRank(subjectRanks.science)}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="point-system-explanation">
          <h2>📊 About the Point System</h2>
          <div className="explanation-content">
            <p className="explanation-intro">
              The point system is designed to track your learning progress and motivate you to keep improving!
            </p>
            
            <div className="explanation-section">
              <h3>🎯 How to Earn Points</h3>
              <ul>
                <li><strong>Quizzes:</strong> Complete quizzes in any subject to earn points based on your score</li>
                <li><strong>Games:</strong> Play interactive games (Speed Math, Word Builder, Element Match, Zombie Shooter, Quiz Show, Space Race) to earn points</li>
                <li><strong>Practice Problems:</strong> Complete practice problems in learning paths to unlock new lessons</li>
              </ul>
            </div>

            <div className="explanation-section">
              <h3>⭐ Ranking System</h3>
              <p>As you earn points, you'll rank up through different tiers:</p>
              <div className="rank-list">
                <div className="rank-item">🌱 <strong>Dirt</strong> - Starting rank (0 points)</div>
                <div className="rank-item">🪨 <strong>Stone</strong> - 100+ points</div>
                <div className="rank-item">🥉 <strong>Bronze</strong> - 500+ points</div>
                <div className="rank-item">⚙️ <strong>Iron</strong> - 1,000+ points</div>
                <div className="rank-item">🥇 <strong>Gold</strong> - 2,500+ points</div>
                <div className="rank-item">💎 <strong>Diamond</strong> - 5,000+ points</div>
                <div className="rank-item">💠 <strong>Crystal</strong> - 10,000+ points</div>
                <div className="rank-item">💚 <strong>Emerald</strong> - 20,000+ points</div>
                <div className="rank-item">👑 <strong>Master</strong> - 50,000+ points (with 5 subtiers: V, IV, III, II, I)</div>
                <div className="rank-item">🌟 <strong>Elite</strong> - 100,000+ points (with 5 subtiers: V, IV, III, II, I)</div>
                <div className="rank-item">🏆 <strong>Grandmaster</strong> - 200,000+ points (with 5 subtiers: V, IV, III, II, I)</div>
              </div>
            </div>

            <div className="explanation-section">
              <h3>💰 Coins</h3>
              <p>Coins are earned alongside points from quizzes and games. Use coins to:</p>
              <ul>
                <li>Buy new avatars in the Avatar Shop</li>
                <li>Customize your profile picture</li>
                <li>Show off your achievements!</li>
              </ul>
            </div>

            <div className="explanation-section">
              <h3>🏆 Leaderboards</h3>
              <p>Your total points determine your position on subject-specific leaderboards. Compete with other students to reach the top!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile

