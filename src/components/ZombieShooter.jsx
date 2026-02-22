import { useState, useEffect, useRef, useCallback } from 'react'
import { getLessonQuestionsForGame } from '../utils/completedLessons'
import './ZombieShooter.css'

const AVATARS = {
  'default': '👤', 'student': '🎓', 'scientist': '👨‍🔬', 'teacher': '👩‍🏫',
  'astronaut': '👨‍🚀', 'ninja': '🥷', 'wizard': '🧙', 'robot': '🤖',
  'alien': '👽', 'superhero': '🦸', 'dragon': '🐉', 'unicorn': '🦄',
  'phoenix': '🔥', 'crown': '👑', 'trophy': '🏆'
}

const WEAPONS = {
  pistol: { name: 'Pistol', damage: 1, speed: 500, icon: '🔫', type: 'gun', upgrades: ['damage', 'speed', 'damage'] },
  rifle: { name: 'Rifle', damage: 2, speed: 300, icon: '🔫', type: 'gun', upgrades: ['damage', 'speed', 'damage'] },
  shotgun: { name: 'Shotgun', damage: 3, speed: 800, icon: '💥', type: 'gun', upgrades: ['damage', 'speed', 'damage'] },
  laser: { name: 'Laser', damage: 4, speed: 200, icon: '⚡', type: 'gun', upgrades: ['damage', 'speed', 'damage'] },
  plasma: { name: 'Plasma Cannon', damage: 5, speed: 400, icon: '💫', type: 'gun', upgrades: ['damage', 'speed', 'damage'] },
  peacock: { name: 'Peacock Feathers', damage: 2, speed: 400, icon: '🪶', type: 'feather', upgrades: ['damage', 'count', 'speed'] },
  forcefield: { name: 'Dark Energy Forcefield', damage: 1, speed: 0, icon: '🌀', type: 'forcefield', upgrades: ['damage', 'radius', 'damage'] }
}

const TRAITS = {
  speed: { name: 'Speed Boost', effect: '+20% Move Speed', icon: '⚡' },
  health: { name: 'Health Boost', effect: '+1 Max Health', icon: '❤️' },
  damage: { name: 'Damage Boost', effect: '+25% Damage', icon: '💪' },
  reload: { name: 'Fast Reload', effect: '-30% Reload Time', icon: '🔄' },
  armor: { name: 'Armor', effect: '+1 Armor Point', icon: '🛡️' }
}

function ZombieShooter({ user, subject, onGameEnd }) {
  const [questions, setQuestions] = useState([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showQuestion, setShowQuestion] = useState(false)
  const [showWeaponChoice, setShowWeaponChoice] = useState(false)
  const [showUpgradeChoice, setShowUpgradeChoice] = useState(false)
  const [score, setScore] = useState(0)
  const [level, setLevel] = useState(1)
  const [zombiesKilled, setZombiesKilled] = useState(0)
  const [zombiesToNextLevel, setZombiesToNextLevel] = useState(5)
  const [health, setHealth] = useState(3)
  const [maxHealth, setMaxHealth] = useState(3)
  const [armor, setArmor] = useState(0)
  const [zombies, setZombies] = useState([])
  const [bullets, setBullets] = useState([])
  const [feathers, setFeathers] = useState([])
  const [forcefield, setForcefield] = useState(null)
  const [gameActive, setGameActive] = useState(false)
  const [playerPos, setPlayerPos] = useState({ x: 600, y: 400 })
  const [playerAngle, setPlayerAngle] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 600, y: 400 })
  const [keys, setKeys] = useState({})
  const [weapons, setWeapons] = useState([])
  const [weaponUpgrades, setWeaponUpgrades] = useState({})
  const [lastShots, setLastShots] = useState({})
  const [traits, setTraits] = useState([])
  const [levelUpReward, setLevelUpReward] = useState(null)
  const [avatar, setAvatar] = useState('default')
  const [avatarColor, setAvatarColor] = useState('#4a90e2')
  const [loading, setLoading] = useState(true)
  const gameAreaRef = useRef(null)
  const moveSpeed = traits.includes('speed') ? 4 : 3
  
  // Game area dimensions (bigger map)
  const GAME_WIDTH = 1200
  const GAME_HEIGHT = 800
  const PLAYER_SIZE = 30

  useEffect(() => {
    if (!user || !user.username) {
      setLoading(false)
      return
    }
    
    try {
      const userKey = `user-${user.username}`
      const userData = JSON.parse(localStorage.getItem(userKey) || '{}')
      setAvatar(userData.avatar || 'default')
      setAvatarColor(userData.avatarColor || '#4a90e2')
      
      const lessonQuestions = getLessonQuestionsForGame(user.username, subject, 30)
      
      if (lessonQuestions.length === 0) {
        setLoading(false)
        return
      }
      setQuestions(lessonQuestions)
      setLoading(false)
      // Show weapon choice at start
      setShowWeaponChoice(true)
    } catch (error) {
      console.error('Error loading game:', error)
      setLoading(false)
      setShowWeaponChoice(true)
    }
  }, [user, subject])

  // Handle mouse position for aiming
  useEffect(() => {
    if (!gameActive || showQuestion) return
    
    const handleMouseMove = (e) => {
      if (gameAreaRef.current) {
        const rect = gameAreaRef.current.getBoundingClientRect()
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        })
        
        // Update player angle to face mouse
        const dx = (e.clientX - rect.left) - playerPos.x
        const dy = (e.clientY - rect.top) - playerPos.y
        const angle = Math.atan2(dy, dx) * (180 / Math.PI)
        setPlayerAngle(angle)
      }
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [gameActive, showQuestion, playerPos])

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e) => {
      setKeys(prev => ({ ...prev, [e.key.toLowerCase()]: true }))
    }
    const handleKeyUp = (e) => {
      setKeys(prev => ({ ...prev, [e.key.toLowerCase()]: false }))
    }
    
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  // Player movement
  useEffect(() => {
    if (!gameActive || showQuestion) return
    
    const interval = setInterval(() => {
      setPlayerPos(prev => {
        let newX = prev.x
        let newY = prev.y
        
        if (keys['w'] || keys['arrowup']) {
          newY = Math.max(PLAYER_SIZE, prev.y - moveSpeed)
        }
        if (keys['s'] || keys['arrowdown']) {
          newY = Math.min(GAME_HEIGHT - PLAYER_SIZE, prev.y + moveSpeed)
        }
        if (keys['a'] || keys['arrowleft']) {
          newX = Math.max(PLAYER_SIZE, prev.x - moveSpeed)
        }
        if (keys['d'] || keys['arrowright']) {
          newX = Math.min(GAME_WIDTH - PLAYER_SIZE, prev.x + moveSpeed)
        }
        
        return { x: newX, y: newY }
      })
    }, 16) // ~60fps
    
    return () => clearInterval(interval)
  }, [keys, gameActive, showQuestion, moveSpeed])

  // Shooting (guns shoot at mouse, feathers shoot in movement direction)
  useEffect(() => {
    if (!gameActive || showQuestion) return
    
    const handleShoot = (e) => {
      if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault()
        const now = Date.now()
        
        weapons.forEach(weaponId => {
          const weapon = WEAPONS[weaponId]
          if (!weapon) return
          
          const upgrades = weaponUpgrades[weaponId] || 0
          const baseSpeed = weapon.speed
          const actualSpeed = Math.max(50, baseSpeed - (upgrades * 30))
          const lastShot = lastShots[weaponId] || 0
          
          if (now - lastShot >= actualSpeed) {
            if (weapon.type === 'gun') {
              // Shoot at mouse pointer
              const dx = mousePos.x - playerPos.x
              const dy = mousePos.y - playerPos.y
              const distance = Math.sqrt(dx * dx + dy * dy)
              const angle = Math.atan2(dy, dx)
              
              const baseDamage = weapon.damage + Math.floor(upgrades / 3)
              const bullet = {
                id: Date.now() + Math.random(),
                x: playerPos.x,
                y: playerPos.y,
                angle: angle * (180 / Math.PI),
                angleRad: angle,
                damage: baseDamage,
                vx: (dx / distance) * 10,
                vy: (dy / distance) * 10
              }
              setBullets(prev => [...prev, bullet])
            } else if (weapon.type === 'feather') {
              // Shoot in movement direction
              let moveAngle = 0
              if (keys['w'] || keys['arrowup']) moveAngle = -90
              else if (keys['s'] || keys['arrowdown']) moveAngle = 90
              else if (keys['a'] || keys['arrowleft']) moveAngle = 180
              else if (keys['d'] || keys['arrowright']) moveAngle = 0
              else moveAngle = playerAngle // Use mouse angle if not moving
              
              // Diagonal movement
              if ((keys['w'] || keys['arrowup']) && (keys['a'] || keys['arrowleft'])) moveAngle = -135
              if ((keys['w'] || keys['arrowup']) && (keys['d'] || keys['arrowright'])) moveAngle = -45
              if ((keys['s'] || keys['arrowdown']) && (keys['a'] || keys['arrowleft'])) moveAngle = 135
              if ((keys['s'] || keys['arrowdown']) && (keys['d'] || keys['arrowright'])) moveAngle = 45
              
              const angleRad = (moveAngle * Math.PI) / 180
              const featherCount = 1 + Math.floor(upgrades / 3) // More feathers with upgrades
              
              for (let i = 0; i < featherCount; i++) {
                const spread = (i - (featherCount - 1) / 2) * 15 // Spread feathers
                const featherAngle = moveAngle + spread
                const featherAngleRad = (featherAngle * Math.PI) / 180
                
                const baseDamage = weapon.damage + Math.floor(upgrades / 3)
                const feather = {
                  id: Date.now() + Math.random() + i,
                  x: playerPos.x,
                  y: playerPos.y,
                  angle: featherAngle,
                  angleRad: featherAngleRad,
                  damage: baseDamage,
                  vx: Math.cos(featherAngleRad) * 8,
                  vy: Math.sin(featherAngleRad) * 8
                }
                setFeathers(prev => [...prev, feather])
              }
            } else if (weapon.type === 'forcefield') {
              // Toggle forcefield
              const baseRadius = 100 + (upgrades * 20)
              const baseDamage = weapon.damage + Math.floor(upgrades / 3)
              setForcefield(prev => prev ? null : {
                x: playerPos.x,
                y: playerPos.y,
                radius: baseRadius,
                damage: baseDamage,
                id: Date.now()
              })
            }
            
            setLastShots(prev => ({ ...prev, [weaponId]: now }))
          }
        })
      }
    }
    
    window.addEventListener('keydown', handleShoot)
    return () => window.removeEventListener('keydown', handleShoot)
  }, [gameActive, showQuestion, playerPos, mousePos, weapons, weaponUpgrades, lastShots, keys, playerAngle])

  // Move bullets
  useEffect(() => {
    if (!gameActive || showQuestion) return
    
    const interval = setInterval(() => {
      setBullets(prev => prev.map(b => ({
        ...b,
        x: b.x + b.vx,
        y: b.y + b.vy
      })).filter(b => b.x > -50 && b.x < GAME_WIDTH + 50 && b.y > -50 && b.y < GAME_HEIGHT + 50))
    }, 16)
    
    return () => clearInterval(interval)
  }, [gameActive, showQuestion])

  // Move feathers
  useEffect(() => {
    if (!gameActive || showQuestion) return
    
    const interval = setInterval(() => {
      setFeathers(prev => prev.map(f => ({
        ...f,
        x: f.x + f.vx,
        y: f.y + f.vy
      })).filter(f => f.x > -50 && f.x < GAME_WIDTH + 50 && f.y > -50 && f.y < GAME_HEIGHT + 50))
    }, 16)
    
    return () => clearInterval(interval)
  }, [gameActive, showQuestion])

  // Forcefield follows player and damages zombies
  useEffect(() => {
    if (!gameActive || showQuestion || !forcefield) return
    
    const forcefieldWeapon = weapons.find(w => WEAPONS[w]?.type === 'forcefield')
    const upgrades = forcefieldWeapon ? (weaponUpgrades[forcefieldWeapon] || 0) : 0
    const baseDamage = forcefieldWeapon ? (WEAPONS[forcefieldWeapon].damage + Math.floor(upgrades / 3)) : 1
    const baseRadius = forcefieldWeapon ? (100 + (upgrades * 20)) : 100
    
    setForcefield(prev => ({
      ...prev,
      x: playerPos.x,
      y: playerPos.y,
      radius: baseRadius,
      damage: baseDamage
    }))
    
    const interval = setInterval(() => {
      setZombies(prev => prev.map(zombie => {
        const dx = playerPos.x - zombie.x
        const dy = playerPos.y - zombie.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        
        if (distance < baseRadius) {
          const newHealth = zombie.health - baseDamage
          if (newHealth <= 0) {
            setZombiesKilled(prev => {
              const newCount = prev + 1
              setScore(prevScore => prevScore + 50 * level)
              
              setZombiesToNextLevel(prevRequired => {
                if (newCount >= prevRequired) {
                  // Trigger level up
                  setLevel(prevLevel => {
                    const newLevel = prevLevel + 1
                    setZombiesKilled(0)
                    setZombiesToNextLevel(prev => prev + 3)
                    setHealth(prevHealth => {
                      const maxHp = maxHealth + (traits.includes('health') ? 1 : 0)
                      return Math.min(prevHealth + 1, maxHp)
                    })
                    
                    if (newLevel % 5 === 0) {
                      setShowWeaponChoice(true)
                    } else {
                      setShowUpgradeChoice(true)
                    }
                    
                    return newLevel
                  })
                  return prevRequired + 3
                }
                return prevRequired
              })
              
              return newCount
            })
            return null
          }
          return { ...zombie, health: newHealth }
        }
        return zombie
      }).filter(z => z !== null))
    }, 200) // Damage every 200ms
    
    return () => clearInterval(interval)
  }, [gameActive, showQuestion, forcefield, playerPos, level, weapons, weaponUpgrades])

  // Spawn zombies
  useEffect(() => {
    if (!gameActive || showQuestion || questions.length === 0) return
    
    const spawnInterval = setInterval(() => {
      if (zombies.length < level + 3) {
        const side = Math.floor(Math.random() * 4)
        let x, y
        switch(side) {
          case 0: // Top
            x = Math.random() * GAME_WIDTH
            y = -40
            break
          case 1: // Right
            x = GAME_WIDTH + 40
            y = Math.random() * GAME_HEIGHT
            break
          case 2: // Bottom
            x = Math.random() * GAME_WIDTH
            y = GAME_HEIGHT + 40
            break
          default: // Left
            x = -40
            y = Math.random() * GAME_HEIGHT
            break
        }
        
        const zombie = {
          id: Date.now() + Math.random(),
          x,
          y,
          speed: 0.5 + (level * 0.1),
          health: 1 + Math.floor(level / 3)
        }
        setZombies(prev => [...prev, zombie])
      }
    }, Math.max(500, 2000 - (level * 100)))
    
    return () => clearInterval(spawnInterval)
  }, [gameActive, showQuestion, zombies.length, level, questions.length])

  // Move zombies toward player
  useEffect(() => {
    if (!gameActive || showQuestion) return
    
    const interval = setInterval(() => {
      setZombies(prev => prev.map(zombie => {
        const dx = playerPos.x - zombie.x
        const dy = playerPos.y - zombie.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        
        if (distance < 40) {
          const damage = armor > 0 ? 0 : 1
          setHealth(prev => {
            if (prev <= damage) {
              setGameActive(false)
              return 0
            }
            return prev - damage
          })
          if (armor > 0) {
            setArmor(prev => prev - 1)
          }
          return null
        }
        
        const moveX = (dx / distance) * zombie.speed
        const moveY = (dy / distance) * zombie.speed
        
        return {
          ...zombie,
          x: zombie.x + moveX,
          y: zombie.y + moveY
        }
      }).filter(z => z !== null))
    }, 16)
    
    return () => clearInterval(interval)
  }, [gameActive, showQuestion, playerPos, armor])

  // Check bullet-zombie collisions
  useEffect(() => {
    if (!gameActive || showQuestion) return
    
    const interval = setInterval(() => {
      setBullets(prevBullets => {
        const remainingBullets = []
        let killedCount = 0
        
        setZombies(prevZombies => {
          const newZombies = [...prevZombies]
          
          for (const bullet of prevBullets) {
            let hit = false
            
            for (let i = newZombies.length - 1; i >= 0; i--) {
              const zombie = newZombies[i]
              const dx = bullet.x - zombie.x
              const dy = bullet.y - zombie.y
              const distance = Math.sqrt(dx * dx + dy * dy)
              
              if (distance < 30) {
                hit = true
                const newHealth = zombie.health - bullet.damage
                
                if (newHealth <= 0) {
                  killedCount++
                  newZombies.splice(i, 1)
                } else {
                  newZombies[i] = { ...zombie, health: newHealth }
                }
                break
              }
            }
            
            if (!hit) {
              remainingBullets.push(bullet)
            }
          }
          
          if (killedCount > 0) {
            setZombiesKilled(prev => {
              const newCount = prev + killedCount
              setScore(prevScore => prevScore + 50 * level * killedCount)
              
              setZombiesToNextLevel(prevRequired => {
                if (newCount >= prevRequired) {
                  handleLevelUp()
                  return prevRequired + 3
                }
                return prevRequired
              })
              
              return newCount
            })
          }
          
          return newZombies
        })
        
        return remainingBullets
      })
    }, 50)
    
    return () => clearInterval(interval)
  }, [gameActive, showQuestion, level])

  // Check feather-zombie collisions
  useEffect(() => {
    if (!gameActive || showQuestion) return
    
    const interval = setInterval(() => {
      setFeathers(prevFeathers => {
        const remainingFeathers = []
        let killedCount = 0
        
        setZombies(prevZombies => {
          const newZombies = [...prevZombies]
          
          for (const feather of prevFeathers) {
            let hit = false
            
            for (let i = newZombies.length - 1; i >= 0; i--) {
              const zombie = newZombies[i]
              const dx = feather.x - zombie.x
              const dy = feather.y - zombie.y
              const distance = Math.sqrt(dx * dx + dy * dy)
              
              if (distance < 30) {
                hit = true
                const newHealth = zombie.health - feather.damage
                
                if (newHealth <= 0) {
                  killedCount++
                  newZombies.splice(i, 1)
                } else {
                  newZombies[i] = { ...zombie, health: newHealth }
                }
                break
              }
            }
            
            if (!hit) {
              remainingFeathers.push(feather)
            }
          }
          
          if (killedCount > 0) {
            setZombiesKilled(prev => {
              const newCount = prev + killedCount
              setScore(prevScore => prevScore + 50 * level * killedCount)
              
              setZombiesToNextLevel(prevRequired => {
                if (newCount >= prevRequired) {
                  handleLevelUp()
                  return prevRequired + 3
                }
                return prevRequired
              })
              
              return newCount
            })
          }
          
          return newZombies
        })
        
        return remainingFeathers
      })
    }, 50)
    
    return () => clearInterval(interval)
  }, [gameActive, showQuestion, level])

  const handleLevelUp = () => {
    setLevel(prev => {
      const newLevel = prev + 1
      setZombiesKilled(0)
      setZombiesToNextLevel(prevRequired => prevRequired + 3)
      setHealth(prevHealth => {
        const maxHp = maxHealth + (traits.includes('health') ? 1 : 0)
        return Math.min(prevHealth + 1, maxHp)
      })
      
      // Every 5 levels, offer new weapon choice
      if (newLevel % 5 === 0) {
        setShowWeaponChoice(true)
      } else {
        // Every other level, offer upgrade choice
        setShowUpgradeChoice(true)
      }
      
      return newLevel
    })
  }

  const handleWeaponChoice = (weaponId) => {
    if (!weapons.includes(weaponId)) {
      setWeapons(prev => [...prev, weaponId])
      setWeaponUpgrades(prev => ({ ...prev, [weaponId]: 0 }))
    }
    setShowWeaponChoice(false)
    if (!gameActive) setGameActive(true)
  }

  const handleUpgradeChoice = (weaponId) => {
    setWeaponUpgrades(prev => ({
      ...prev,
      [weaponId]: (prev[weaponId] || 0) + 1
    }))
    setShowUpgradeChoice(false)
  }

  const handleAnswer = (answerIndex) => {
    if (selectedAnswer !== null || !showQuestion) return
    
    const currentQuestion = questions[currentQuestionIndex]
    const isCorrect = answerIndex === currentQuestion.correct
    
    setSelectedAnswer(answerIndex)
    
    setTimeout(() => {
      if (isCorrect) {
        const traitKeys = Object.keys(TRAITS).filter(t => !traits.includes(t))
        if (traitKeys.length > 0 && Math.random() < 0.5) {
          const newTrait = traitKeys[Math.floor(Math.random() * traitKeys.length)]
          setTraits(prev => [...prev, newTrait])
          
          if (newTrait === 'health') {
            setMaxHealth(prev => prev + 1)
            setHealth(prev => prev + 1)
          }
          
          setLevelUpReward([{ type: 'trait', value: newTrait }])
          setTimeout(() => setLevelUpReward(null), 3000)
        }
        
        setScore(prev => prev + 200)
      }
      
      setCurrentQuestionIndex(prev => {
        if (prev >= questions.length - 1) {
          setGameActive(false)
          onGameEnd({ score, questions: questions.length, level })
          return prev
        }
        return prev + 1
      })
      
      setShowQuestion(false)
      setSelectedAnswer(null)
    }, 1500)
  }

  const availableWeapons = Object.keys(WEAPONS).filter(w => !weapons.includes(w))
  const currentWeapons = weapons.map(w => WEAPONS[w]).filter(Boolean)

  if (loading) {
    return (
      <div className="zombie-shooter">
        <div className="game-message">
          <h2>Loading Game...</h2>
        </div>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="zombie-shooter">
        <div className="game-message">
          <h2>No Completed Lessons</h2>
          <p>Complete at least one lesson (solve 5 practice problems) to play this game!</p>
          <button className="btn" onClick={() => onGameEnd({ score: 0, questions: 0, level: 1 })}>
            Go Back
          </button>
        </div>
      </div>
    )
  }

  if (showWeaponChoice) {
    const weaponsToChoose = weapons.length === 0 
      ? ['pistol', 'peacock', 'forcefield'] // Starting weapons
      : availableWeapons.slice(0, 3) // Next 3 available weapons
    
    return (
      <div className="zombie-shooter">
        <div className="weapon-choice-modal">
          <div className="weapon-choice-panel">
            <h2>{weapons.length === 0 ? 'Choose Your Starting Weapon!' : `Level ${level} - Choose a New Weapon!`}</h2>
            <div className="weapon-options">
              {weaponsToChoose.map(weaponId => {
                const weapon = WEAPONS[weaponId]
                return (
                  <button
                    key={weaponId}
                    className="weapon-choice-btn"
                    onClick={() => handleWeaponChoice(weaponId)}
                  >
                    <div className="weapon-icon">{weapon.icon}</div>
                    <div className="weapon-name">{weapon.name}</div>
                    <div className="weapon-desc">
                      {weapon.type === 'gun' && 'Shoots at mouse pointer'}
                      {weapon.type === 'feather' && 'Shoots in movement direction'}
                      {weapon.type === 'forcefield' && 'Damage enemies around you'}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (showUpgradeChoice) {
    return (
      <div className="zombie-shooter">
        <div className="upgrade-choice-modal">
          <div className="upgrade-choice-panel">
            <h2>Level Up! Choose a Weapon to Upgrade:</h2>
            <div className="upgrade-options">
              {weapons.map(weaponId => {
                const weapon = WEAPONS[weaponId]
                if (!weapon) return null
                const upgrades = weaponUpgrades[weaponId] || 0
                const upgradeTypes = weapon.upgrades || []
                const nextUpgrade = upgradeTypes[upgrades % upgradeTypes.length]
                
                return (
                  <button
                    key={weaponId}
                    className="upgrade-choice-btn"
                    onClick={() => handleUpgradeChoice(weaponId)}
                  >
                    <div className="weapon-icon">{weapon.icon}</div>
                    <div className="weapon-name">{weapon.name}</div>
                    <div className="upgrade-level">Level {upgrades + 1}</div>
                    <div className="upgrade-type">
                      +{nextUpgrade === 'damage' ? 'Damage' : nextUpgrade === 'speed' ? 'Speed' : 'Count'}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!gameActive && health <= 0) {
    return (
      <div className="zombie-shooter">
        <div className="game-over">
          <h2>Game Over!</h2>
          <p>Final Score: {score}</p>
          <p>Level Reached: {level}</p>
          <p>Zombies Killed: {zombiesKilled}</p>
          <button className="btn" onClick={() => onGameEnd({ score, questions: currentQuestionIndex, level })}>
            Continue
          </button>
        </div>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]

  return (
    <div className="zombie-shooter" ref={gameAreaRef}>
      <div className="game-stats">
        <div className="stat">Score: {score}</div>
        <div className="stat">Level: {level}</div>
        <div className="stat">Health: {'❤️'.repeat(health)}{'🤍'.repeat(maxHealth - health)}</div>
        {armor > 0 && <div className="stat">Armor: {'🛡️'.repeat(armor)}</div>}
        <div className="stat">Killed: {zombiesKilled}/{zombiesToNextLevel}</div>
      </div>
      
      <div className="game-controls-hint">
        WASD/Arrows: Move • SPACE: Shoot • Guns shoot at mouse pointer, feathers shoot in movement direction!
      </div>

      {levelUpReward && (
        <div className="level-up-reward">
          {levelUpReward.map((reward, idx) => (
            <div key={idx} className="reward-item">
              {reward.type === 'trait' && (
                <>
                  <span>{TRAITS[reward.value]?.icon}</span>
                  <span>Gained: {TRAITS[reward.value]?.name}</span>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {weapons.length > 0 && (
        <div className="weapons-display">
          <strong>Weapons:</strong>
          {weapons.map((weaponId, idx) => {
            const weapon = WEAPONS[weaponId]
            if (!weapon) return null
            const upgrades = weaponUpgrades[weaponId] || 0
            return (
              <span key={idx} title={`${weapon.name} (Level ${upgrades + 1})`}>
                {weapon.icon} {upgrades > 0 && `+${upgrades}`}
              </span>
            )
          })}
        </div>
      )}

      {traits.length > 0 && (
        <div className="traits-display">
          <strong>Traits:</strong>
          {traits.map((trait, idx) => (
            <span key={idx} title={TRAITS[trait]?.effect}>
              {TRAITS[trait]?.icon}
            </span>
          ))}
        </div>
      )}
      
      <div className="game-area">
        <div 
          className="player"
          style={{
            left: `${playerPos.x}px`,
            top: `${playerPos.y}px`,
            backgroundColor: avatarColor,
            transform: `translate(-50%, -50%) rotate(${playerAngle + 90}deg)`
          }}
        >
          {AVATARS[avatar] || '👤'}
        </div>
        
        {forcefield && (
          <div
            className="forcefield"
            style={{
              left: `${forcefield.x}px`,
              top: `${forcefield.y}px`,
              width: `${forcefield.radius * 2}px`,
              height: `${forcefield.radius * 2}px`,
              transform: 'translate(-50%, -50%)'
            }}
          />
        )}
        
        {bullets.map(bullet => (
          <div
            key={bullet.id}
            className="bullet"
            style={{
              left: `${bullet.x}px`,
              top: `${bullet.y}px`,
              transform: `translate(-50%, -50%) rotate(${bullet.angle}deg)`
            }}
          />
        ))}
        
        {feathers.map(feather => (
          <div
            key={feather.id}
            className="feather"
            style={{
              left: `${feather.x}px`,
              top: `${feather.y}px`,
              transform: `translate(-50%, -50%) rotate(${feather.angle + 90}deg)`
            }}
          >
            🪶
          </div>
        ))}
        
        {zombies.map(zombie => (
          <div
            key={zombie.id}
            className="zombie"
            style={{
              left: `${zombie.x}px`,
              top: `${zombie.y}px`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            🧟
          </div>
        ))}
      </div>

      {showQuestion && currentQuestion && (
        <div className="question-modal">
          <div className="question-panel">
            <h2>Level Up! Answer correctly to unlock rewards!</h2>
            <h3>{currentQuestion.question}</h3>
            <div className="answer-options">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  className={`answer-btn ${
                    selectedAnswer === index
                      ? index === currentQuestion.correct
                        ? 'correct'
                        : 'incorrect'
                      : ''
                  }`}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ZombieShooter
