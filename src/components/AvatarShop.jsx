import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './AvatarShop.css'

const AVATARS = [
  { id: 'default', name: 'Default', emoji: '👤', price: 0, unlocked: true },
  { id: 'student', name: 'Student', emoji: '🎓', price: 100 },
  { id: 'scientist', name: 'Scientist', emoji: '👨‍🔬', price: 150 },
  { id: 'teacher', name: 'Teacher', emoji: '👩‍🏫', price: 200 },
  { id: 'astronaut', name: 'Astronaut', emoji: '👨‍🚀', price: 250 },
  { id: 'ninja', name: 'Ninja', emoji: '🥷', price: 300 },
  { id: 'wizard', name: 'Wizard', emoji: '🧙', price: 350 },
  { id: 'robot', name: 'Robot', emoji: '🤖', price: 400 },
  { id: 'alien', name: 'Alien', emoji: '👽', price: 500 },
  { id: 'superhero', name: 'Superhero', emoji: '🦸', price: 600 },
  { id: 'dragon', name: 'Dragon', emoji: '🐉', price: 750 },
  { id: 'unicorn', name: 'Unicorn', emoji: '🦄', price: 1000 },
  { id: 'phoenix', name: 'Phoenix', emoji: '🔥', price: 1500 },
  { id: 'crown', name: 'Royal', emoji: '👑', price: 2000 },
  { id: 'trophy', name: 'Champion', emoji: '🏆', price: 3000 }
]

function AvatarShop({ user, theme, toggleTheme, onAvatarChange }) {
  const navigate = useNavigate()
  const [coins, setCoins] = useState(0)
  const [currentAvatar, setCurrentAvatar] = useState('default')
  const [currentColor, setCurrentColor] = useState('#4a90e2')
  const [unlockedAvatars, setUnlockedAvatars] = useState(['default'])

  useEffect(() => {
    if (user) {
      const userKey = `user-${user.username}`
      const userData = JSON.parse(localStorage.getItem(userKey) || '{}')
      setCoins(userData.coins || 0)
      setCurrentAvatar(userData.avatar || 'default')
      setCurrentColor(userData.avatarColor || '#4a90e2')
      setUnlockedAvatars(userData.unlockedAvatars || ['default'])
    }
  }, [user])

  const handleBuy = (avatar) => {
    if (unlockedAvatars.includes(avatar.id)) {
      // Already unlocked, just equip
      handleEquip(avatar.id)
      return
    }

    if (coins >= avatar.price) {
      const userKey = `user-${user.username}`
      const userData = JSON.parse(localStorage.getItem(userKey) || '{}')
      userData.coins = coins - avatar.price
      userData.unlockedAvatars = [...unlockedAvatars, avatar.id]
      userData.avatar = avatar.id
      localStorage.setItem(userKey, JSON.stringify(userData))
      
      setCoins(userData.coins)
      setUnlockedAvatars(userData.unlockedAvatars)
      setCurrentAvatar(avatar.id)
      if (onAvatarChange) onAvatarChange(avatar.id)
    } else {
      alert(`You need ${avatar.price - coins} more coins to buy this avatar!`)
    }
  }

  const handleEquip = (avatarId) => {
    if (unlockedAvatars.includes(avatarId)) {
      const userKey = `user-${user.username}`
      const userData = JSON.parse(localStorage.getItem(userKey) || '{}')
      userData.avatar = avatarId
      localStorage.setItem(userKey, JSON.stringify(userData))
      setCurrentAvatar(avatarId)
      if (onAvatarChange) onAvatarChange(avatarId)
    }
  }

  const getAvatarEmoji = (avatarId) => {
    const avatar = AVATARS.find(a => a.id === avatarId)
    return avatar ? avatar.emoji : '👤'
  }

  const handleColorChange = (color) => {
    setCurrentColor(color)
    if (user) {
      const userKey = `user-${user.username}`
      const userData = JSON.parse(localStorage.getItem(userKey) || '{}')
      userData.avatarColor = color
      localStorage.setItem(userKey, JSON.stringify(userData))
      if (onAvatarChange) onAvatarChange(currentAvatar, color)
    }
  }

  const avatarColors = [
    { name: 'Blue', value: '#4a90e2' },
    { name: 'Red', value: '#e24a4a' },
    { name: 'Green', value: '#4ae24a' },
    { name: 'Purple', value: '#9b4ae2' },
    { name: 'Orange', value: '#e29b4a' },
    { name: 'Pink', value: '#e24a9b' },
    { name: 'Yellow', value: '#e2e24a' },
    { name: 'Cyan', value: '#4ae2e2' },
    { name: 'Black', value: '#2a2a2a' },
    { name: 'White', value: '#f0f0f0' }
  ]

  return (
    <div className="avatar-shop-page">
      <header className="header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate('/home')}>
            ← Back to Home
          </button>
        </div>
        <div className="header-actions">
          <div className="coins-display">
            💰 {coins} Coins
          </div>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>
        </div>
      </header>

      <div className="container">
        <h1 className="page-title">Avatar Shop</h1>
        <p className="page-subtitle">Buy and customize your profile avatar</p>

        <div className="current-avatar-section">
          <h2>Current Avatar</h2>
          <div className="current-avatar-display">
            <div 
              className="avatar-large" 
              style={{ 
                backgroundColor: currentColor,
                color: currentColor === '#f0f0f0' || currentColor === '#e2e24a' ? '#000' : '#fff',
                padding: '1rem',
                borderRadius: '50%',
                fontSize: '4rem',
                width: '120px',
                height: '120px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                border: '3px solid var(--border-color)'
              }}
            >
              {getAvatarEmoji(currentAvatar)}
            </div>
            <p>{AVATARS.find(a => a.id === currentAvatar)?.name || 'Default'}</p>
          </div>
          <div className="color-customization">
            <h3>Customize Color</h3>
            <div className="color-palette">
              {avatarColors.map(color => (
                <button
                  key={color.value}
                  className={`color-option ${currentColor === color.value ? 'selected' : ''}`}
                  style={{ backgroundColor: color.value }}
                  onClick={() => handleColorChange(color.value)}
                  title={color.name}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="avatars-grid">
          {AVATARS.map(avatar => {
            const isUnlocked = unlockedAvatars.includes(avatar.id)
            const isEquipped = currentAvatar === avatar.id
            return (
              <div
                key={avatar.id}
                className={`avatar-card ${isEquipped ? 'equipped' : ''} ${!isUnlocked ? 'locked' : ''}`}
              >
                <div className="avatar-emoji">{avatar.emoji}</div>
                <h3>{avatar.name}</h3>
                {isEquipped && <span className="equipped-badge">Equipped</span>}
                {isUnlocked ? (
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleEquip(avatar.id)}
                    disabled={isEquipped}
                  >
                    {isEquipped ? 'Equipped' : 'Equip'}
                  </button>
                ) : (
                  <>
                    <p className="avatar-price">💰 {avatar.price}</p>
                    <button
                      className="btn"
                      onClick={() => handleBuy(avatar)}
                      disabled={coins < avatar.price}
                    >
                      Buy
                    </button>
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default AvatarShop
