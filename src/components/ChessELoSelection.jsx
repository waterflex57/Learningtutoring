import { useNavigate } from 'react-router-dom'
import './ChessELoSelection.css'

const ELO_RATINGS = [
  { name: 'Beginner', elo: 200, color: '#10b981', icon: '🌱' },
  { name: 'Intermediate', elo: 600, color: '#3b82f6', icon: '📚' },
  { name: 'Advanced', elo: 1200, color: '#8b5cf6', icon: '⭐' },
  { name: 'Advanced II', elo: 1600, color: '#f59e0b', icon: '🔥' },
  { name: 'Master', elo: 2000, color: '#ef4444', icon: '👑' },
  { name: 'Grandmaster', elo: 2400, color: '#ec4899', icon: '🏆' }
]

function ChessELoSelection({ theme, toggleTheme }) {
  const navigate = useNavigate()

  const handleELoClick = (eloRating) => {
    navigate(`/chess/bots/${eloRating.elo}`)
  }

  return (
    <div className="chess-elo-selection">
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
        <h1 className="page-title">Chess - Choose Your ELo Rating</h1>
        <p className="page-subtitle">Select an ELo rating to find opponents at your skill level</p>
        
        <div className="elo-grid">
          {ELO_RATINGS.map((rating, index) => (
            <div
              key={index}
              className="elo-card"
              style={{ borderColor: rating.color }}
              onClick={() => handleELoClick(rating)}
            >
              <div className="elo-icon" style={{ color: rating.color }}>
                {rating.icon}
              </div>
              <h2>{rating.name}</h2>
              <div className="elo-value" style={{ color: rating.color }}>
                {rating.elo === 2400 ? '2400+' : rating.elo} ELo
              </div>
              <p className="elo-description">
                {rating.elo === 200 && 'Perfect for learning the basics'}
                {rating.elo === 600 && 'For players familiar with chess'}
                {rating.elo === 1200 && 'Experienced club players'}
                {rating.elo === 1600 && 'Strong club players'}
                {rating.elo === 2000 && 'Expert level players'}
                {rating.elo === 2400 && 'Master level competition'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ChessELoSelection

