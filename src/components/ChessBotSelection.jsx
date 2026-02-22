import { useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'
import './ChessBotSelection.css'

const BOTS = {
  200: [
    { id: 1, name: 'Chess Novice', personality: 'Friendly and encouraging', icon: '🌱' },
    { id: 2, name: 'Learning Buddy', personality: 'Makes basic mistakes', icon: '🤝' },
    { id: 3, name: 'Practice Partner', personality: 'Great for beginners', icon: '📖' },
    { id: 4, name: 'First Steps', personality: 'Perfect for new players', icon: '👶' },
    { id: 5, name: 'Chess Learner', personality: 'Learning together', icon: '🎓' }
  ],
  600: [
    { id: 1, name: 'Club Player', personality: 'Solid fundamentals', icon: '📚' },
    { id: 2, name: 'Weekend Warrior', personality: 'Casual but competent', icon: '🎯' },
    { id: 3, name: 'Tactical Thinker', personality: 'Good at tactics', icon: '🧩' },
    { id: 4, name: 'Strategic Mind', personality: 'Plans ahead', icon: '🎲' },
    { id: 5, name: 'Improving Player', personality: 'Always learning', icon: '📈' }
  ],
  1200: [
    { id: 1, name: 'Expert Tactician', personality: 'Sharp tactical vision', icon: '⭐' },
    { id: 2, name: 'Position Master', personality: 'Strong positional play', icon: '🏰' },
    { id: 3, name: 'Endgame Specialist', personality: 'Excellent endgame skills', icon: '♟️' },
    { id: 4, name: 'Opening Expert', personality: 'Deep opening knowledge', icon: '📖' },
    { id: 5, name: 'All-Round Player', personality: 'Well-rounded skills', icon: '🎯' }
  ],
  1600: [
    { id: 1, name: 'Advanced Strategist', personality: 'Complex strategies', icon: '🔥' },
    { id: 2, name: 'Master Tactician', personality: 'Advanced tactics', icon: '⚔️' },
    { id: 3, name: 'Positional Genius', personality: 'Deep positional understanding', icon: '🧠' },
    { id: 4, name: 'Calculation Expert', personality: 'Strong calculation', icon: '🔢' },
    { id: 5, name: 'Versatile Master', personality: 'Adapts to any style', icon: '🌊' }
  ],
  2000: [
    { id: 1, name: 'Master Strategist', personality: 'Elite level strategy', icon: '👑' },
    { id: 2, name: 'Tactical Mastermind', personality: 'Brilliant combinations', icon: '💎' },
    { id: 3, name: 'Positional Wizard', personality: 'Perfect positioning', icon: '🧙' },
    { id: 4, name: 'Endgame Master', personality: 'Precise endgame play', icon: '♔' },
    { id: 5, name: 'Grandmaster Style', personality: 'GM-like play', icon: '🌟' }
  ],
  2400: [
    { id: 1, name: 'Grandmaster Pro', personality: 'Near-perfect play', icon: '🏆' },
    { id: 2, name: 'Elite Master', personality: 'World-class level', icon: '👑' },
    { id: 3, name: 'Chess Legend', personality: 'Legendary skills', icon: '🌟' },
    { id: 4, name: 'Perfection Seeker', personality: 'Flawless execution', icon: '💫' },
    { id: 5, name: 'Ultimate Challenge', personality: 'The ultimate test', icon: '⚡' }
  ]
}

const ELO_NAMES = {
  200: 'Beginner',
  600: 'Intermediate',
  1200: 'Advanced',
  1600: 'Advanced II',
  2000: 'Master',
  2400: 'Grandmaster'
}

function ChessBotSelection({ theme, toggleTheme }) {
  const navigate = useNavigate()
  const { elo } = useParams()
  const [selectedColor, setSelectedColor] = useState('white')
  const eloNum = parseInt(elo)
  const bots = BOTS[eloNum] || BOTS[200]
  const eloName = ELO_NAMES[eloNum] || 'Beginner'

  const handleBotClick = (bot) => {
    navigate(`/chess/game/${eloNum}/${bot.id}`, { state: { color: selectedColor } })
  }

  return (
    <div className="chess-bot-selection">
      <header className="header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate('/chess')}>
            ← Back to ELo Selection
          </button>
        </div>
        <div className="header-actions">
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>
        </div>
      </header>

      <div className="container">
        <h1 className="page-title">{eloName} Level ({eloNum} ELo)</h1>
        <p className="page-subtitle">Choose your opponent and piece color</p>
        
        <div className="color-selection">
          <h3>Choose Your Color:</h3>
          <div className="color-options">
            <button
              className={`color-btn ${selectedColor === 'white' ? 'active' : ''}`}
              onClick={() => setSelectedColor('white')}
            >
              ⚪ White (You move first)
            </button>
            <button
              className={`color-btn ${selectedColor === 'black' ? 'active' : ''}`}
              onClick={() => setSelectedColor('black')}
            >
              ⚫ Black (Opponent moves first)
            </button>
          </div>
        </div>

        <div className="bots-grid">
          {bots.map((bot) => (
            <div
              key={bot.id}
              className="bot-card"
              onClick={() => handleBotClick(bot)}
            >
              <div className="bot-icon">{bot.icon}</div>
              <h3>{bot.name}</h3>
              <p className="bot-personality">{bot.personality}</p>
              <div className="bot-elo">ELo: {eloNum}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ChessBotSelection

