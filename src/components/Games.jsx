import { useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { addPoints, getRankInfo, formatRank, calculateCoins } from '../utils/ranking'
import ZombieShooter from './ZombieShooter'
import QuizShow from './QuizShow'
import SpaceRace from './SpaceRace'
import './Games.css'

function Games({ theme, toggleTheme, setSubject, user }) {
  const navigate = useNavigate()
  const { subjectName } = useParams()
  const [gameType, setGameType] = useState(null)
  const [gameScore, setGameScore] = useState(0)
  const [gameTime, setGameTime] = useState(0)
  const [gameActive, setGameActive] = useState(false)
  const [pointsEarned, setPointsEarned] = useState(0)
  const [rankUp, setRankUp] = useState(null)
  const [lessonGameActive, setLessonGameActive] = useState(false)
  const [lessonGameType, setLessonGameType] = useState(null)
  const [coinsEarned, setCoinsEarned] = useState(0)

  useEffect(() => {
    setSubject(subjectName)
  }, [subjectName, setSubject])

  // Math games
  const startMathSpeed = () => {
    setGameType('math-speed')
    setGameScore(0)
    setGameTime(60)
    setGameActive(true)
    startMathSpeedGame()
  }

  const [mathProblem, setMathProblem] = useState({ question: '', answer: 0 })
  const [mathInput, setMathInput] = useState('')

  const generateMathProblem = () => {
    const num1 = Math.floor(Math.random() * 20) + 1
    const num2 = Math.floor(Math.random() * 20) + 1
    const ops = ['+', '-', '*']
    const op = ops[Math.floor(Math.random() * ops.length)]
    let answer
    let question = `${num1} ${op} ${num2}`
    if (op === '+') answer = num1 + num2
    else if (op === '-') answer = num1 - num2
    else answer = num1 * num2
    return { question, answer }
  }

  const startMathSpeedGame = () => {
    setMathProblem(generateMathProblem())
    setMathInput('')
  }

  useEffect(() => {
    if (gameType === 'math-speed' && gameActive && gameTime > 0) {
      const timer = setTimeout(() => setGameTime(prev => prev - 1), 1000)
      return () => clearTimeout(timer)
    } else if (gameTime === 0 && gameActive && gameType === 'math-speed') {
      endGame()
    }
  }, [gameTime, gameActive, gameType])

  const handleMathSubmit = (e) => {
    e.preventDefault()
    if (parseInt(mathInput) === mathProblem.answer) {
      setGameScore(prev => prev + 10)
      setMathProblem(generateMathProblem())
      setMathInput('')
    } else {
      setMathInput('')
    }
  }

  // Reading games
  const startWordBuilder = () => {
    setGameType('word-builder')
    setGameScore(0)
    setGameTime(120)
    setGameActive(true)
    setWordBuilderWords([])
    setCurrentWord('')
    generateWordBuilderLetter()
  }

  const [currentLetter, setCurrentLetter] = useState('')
  const [wordBuilderWords, setWordBuilderWords] = useState([])
  const [currentWord, setCurrentWord] = useState('')

  const generateWordBuilderLetter = () => {
    const vowels = 'AEIOU'
    const consonants = 'BCDFGHJKLMNPQRSTVWXYZ'
    const useVowel = Math.random() > 0.5
    const letter = useVowel 
      ? vowels[Math.floor(Math.random() * vowels.length)]
      : consonants[Math.floor(Math.random() * consonants.length)]
    setCurrentLetter(letter)
  }

  useEffect(() => {
    if (gameType === 'word-builder' && gameActive && gameTime > 0) {
      const timer = setTimeout(() => setGameTime(prev => prev - 1), 1000)
      return () => clearTimeout(timer)
    } else if (gameTime === 0 && gameActive && gameType === 'word-builder') {
      endGame()
    }
  }, [gameTime, gameActive, gameType])

  const handleAddLetter = () => {
    if (currentLetter) {
      setCurrentWord(currentWord + currentLetter)
      generateWordBuilderLetter()
    }
  }

  const handleSubmitWord = () => {
    const wordLower = currentWord.toLowerCase()
    if (currentWord.length >= 3 && !wordBuilderWords.includes(wordLower)) {
      const points = currentWord.length * 5
      setGameScore(prev => prev + points)
      setWordBuilderWords(prev => [...prev, wordLower])
      setCurrentWord('')
      generateWordBuilderLetter()
    }
  }

  // Science games
  const startElementMatch = () => {
    setGameType('element-match')
    setGameScore(0)
    setGameTime(90)
    setGameActive(true)
    setupElementMatch()
  }

  const [elements, setElements] = useState([])
  const [selectedElements, setSelectedElements] = useState([])
  const [matchedPairs, setMatchedPairs] = useState(0)

  const elementData = [
    { symbol: 'H', name: 'Hydrogen' },
    { symbol: 'He', name: 'Helium' },
    { symbol: 'Li', name: 'Lithium' },
    { symbol: 'C', name: 'Carbon' },
    { symbol: 'N', name: 'Nitrogen' },
    { symbol: 'O', name: 'Oxygen' },
    { symbol: 'Na', name: 'Sodium' },
    { symbol: 'Fe', name: 'Iron' }
  ]

  const setupElementMatch = () => {
    const shuffled = [...elementData, ...elementData].sort(() => Math.random() - 0.5)
    setElements(shuffled.map((el, i) => ({ ...el, id: i, flipped: false, matched: false })))
    setSelectedElements([])
    setMatchedPairs(0)
  }

  useEffect(() => {
    if (gameType === 'element-match' && gameActive && gameTime > 0) {
      const timer = setTimeout(() => setGameTime(prev => prev - 1), 1000)
      return () => clearTimeout(timer)
    } else if (gameTime === 0 && gameActive && gameType === 'element-match') {
      endGame()
    }
  }, [gameTime, gameActive, gameType])

  const handleElementClick = (index) => {
    if (elements[index].flipped || elements[index].matched || selectedElements.length >= 2) return
    
    const newElements = [...elements]
    newElements[index].flipped = true
    setElements(newElements)
    
    const newSelected = [...selectedElements, index]
    setSelectedElements(newSelected)
    
    if (newSelected.length === 2) {
      setTimeout(() => {
        const [idx1, idx2] = newSelected
        if (elements[idx1].symbol === elements[idx2].symbol) {
          newElements[idx1].matched = true
          newElements[idx2].matched = true
          setMatchedPairs(prev => prev + 1)
          setGameScore(prev => prev + 20)
        } else {
          newElements[idx1].flipped = false
          newElements[idx2].flipped = false
        }
        setElements(newElements)
        setSelectedElements([])
      }, 1000)
    }
  }

  const endGame = () => {
    setGameActive(false)
    setGameScore(finalScore => {
      const basePoints = Math.floor(finalScore / 10)
      const coins = calculateCoins(finalScore, 100, false) // Games use score, not percentage
      
      const userKey = `user-${user.username}`
      const userData = JSON.parse(localStorage.getItem(userKey) || '{}')
      const subjectPoints = userData[`${subjectName}Points`] || 0
      const currentCoins = userData.coins || 0
      
      const result = addPoints(subjectPoints, basePoints, subjectName)
      setPointsEarned(basePoints)
      setCoinsEarned(coins)
      
      if (result.rankedUp) {
        setRankUp({
          oldRank: formatRank(result.oldRank),
          newRank: formatRank(result.newRank),
          oldColor: result.oldRank.color,
          newColor: result.newRank.color
        })
      }
      
      userData[`${subjectName}Points`] = result.newPoints
      userData[`${subjectName}Rank`] = result.newRank
      userData.coins = currentCoins + coins
      localStorage.setItem(userKey, JSON.stringify(userData))
      
      // Update leaderboard
      const leaderboardKey = `leaderboard-${subjectName}`
      let leaderboard = JSON.parse(localStorage.getItem(leaderboardKey) || '[]')
      const existingIndex = leaderboard.findIndex(entry => entry.username === user.username)
      if (existingIndex >= 0) {
        if (result.newPoints > leaderboard[existingIndex].points) {
          leaderboard[existingIndex].points = result.newPoints
        }
      } else {
        leaderboard.push({ username: user.username, points: result.newPoints })
      }
      leaderboard.sort((a, b) => b.points - a.points)
      localStorage.setItem(leaderboardKey, JSON.stringify(leaderboard))
      
      return finalScore
    })
    setGameType(null)
  }

  const handleLessonGameEnd = (result) => {
    setLessonGameActive(false)
    const basePoints = Math.floor(result.score / 10)
    const coins = calculateCoins(result.score, 100, false)
    
    const userKey = `user-${user.username}`
    const userData = JSON.parse(localStorage.getItem(userKey) || '{}')
    const subjectPoints = userData[`${subjectName}Points`] || 0
    const currentCoins = userData.coins || 0
    
    const pointsResult = addPoints(subjectPoints, basePoints, subjectName)
    setPointsEarned(basePoints)
    setCoinsEarned(coins)
    
    if (pointsResult.rankedUp) {
      setRankUp({
        oldRank: formatRank(pointsResult.oldRank),
        newRank: formatRank(pointsResult.newRank),
        oldColor: pointsResult.oldRank.color,
        newColor: pointsResult.newRank.color
      })
    }
    
    userData[`${subjectName}Points`] = pointsResult.newPoints
    userData[`${subjectName}Rank`] = pointsResult.newRank
    userData.coins = currentCoins + coins
    localStorage.setItem(userKey, JSON.stringify(userData))
    
    // Update leaderboard
    const leaderboardKey = `leaderboard-${subjectName}`
    let leaderboard = JSON.parse(localStorage.getItem(leaderboardKey) || '[]')
    const existingIndex = leaderboard.findIndex(entry => entry.username === user.username)
    if (existingIndex >= 0) {
      if (pointsResult.newPoints > leaderboard[existingIndex].points) {
        leaderboard[existingIndex].points = pointsResult.newPoints
      }
    } else {
      leaderboard.push({ username: user.username, points: pointsResult.newPoints })
    }
    leaderboard.sort((a, b) => b.points - a.points)
    localStorage.setItem(leaderboardKey, JSON.stringify(leaderboard))
    
    setLessonGameType(null)
  }

  const games = {
    math: [
      { id: 'math-speed', name: 'Speed Math', description: 'Solve as many math problems as you can in 60 seconds!', icon: '⚡', type: 'classic' },
      { id: 'zombie-shooter', name: '🧟 Zombie Shooter', description: 'Answer questions from completed lessons to defeat zombies!', icon: '🧟', type: 'lesson' },
      { id: 'quiz-show', name: '📺 Quiz Show', description: 'Test your knowledge in a TV quiz show format!', icon: '📺', type: 'lesson' },
      { id: 'space-race', name: '🚀 Space Race', description: 'Race through space by answering lesson questions!', icon: '🚀', type: 'lesson' }
    ],
    reading: [
      { id: 'word-builder', name: 'Word Builder', description: 'Build words from random letters to score points!', icon: '🔤', type: 'classic' },
      { id: 'zombie-shooter', name: '🧟 Zombie Shooter', description: 'Answer questions from completed lessons to defeat zombies!', icon: '🧟', type: 'lesson' },
      { id: 'quiz-show', name: '📺 Quiz Show', description: 'Test your knowledge in a TV quiz show format!', icon: '📺', type: 'lesson' },
      { id: 'space-race', name: '🚀 Space Race', description: 'Race through space by answering lesson questions!', icon: '🚀', type: 'lesson' }
    ],
    science: [
      { id: 'element-match', name: 'Element Match', description: 'Match chemical symbols with their element names!', icon: '⚗️', type: 'classic' },
      { id: 'zombie-shooter', name: '🧟 Zombie Shooter', description: 'Answer questions from completed lessons to defeat zombies!', icon: '🧟', type: 'lesson' },
      { id: 'quiz-show', name: '📺 Quiz Show', description: 'Test your knowledge in a TV quiz show format!', icon: '📺', type: 'lesson' },
      { id: 'space-race', name: '🚀 Space Race', description: 'Race through space by answering lesson questions!', icon: '🚀', type: 'lesson' }
    ]
  }

  if (lessonGameActive) {
    if (lessonGameType === 'zombie-shooter') {
      return <ZombieShooter user={user} subject={subjectName} onGameEnd={handleLessonGameEnd} />
    }
    if (lessonGameType === 'quiz-show') {
      return <QuizShow user={user} subject={subjectName} onGameEnd={handleLessonGameEnd} />
    }
    if (lessonGameType === 'space-race') {
      return <SpaceRace user={user} subject={subjectName} onGameEnd={handleLessonGameEnd} />
    }
  }

  if (gameActive && !gameType) return null

  return (
    <div className="games-page">
      <header className="header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate(`/subject/${subjectName}`)}>
            ← Back to {subjectName.charAt(0).toUpperCase() + subjectName.slice(1)}
          </button>
        </div>
        <div className="header-actions">
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>
        </div>
      </header>

      <div className="container">
        {!gameActive ? (
          <>
            <h1 className="page-title">Games</h1>
            <p className="page-subtitle">Play games to earn points and improve your rank!</p>
            
            {rankUp && (
              <div className="rank-up-notification" style={{ borderColor: rankUp.newColor }}>
                <h2 style={{ color: rankUp.newColor }}>🎉 RANK UP! 🎉</h2>
                <p><span style={{ color: rankUp.oldColor }}>{rankUp.oldRank}</span> → <span style={{ color: rankUp.newColor, fontWeight: 'bold' }}>{rankUp.newRank}</span></p>
                <button className="btn" onClick={() => setRankUp(null)}>Continue</button>
              </div>
            )}

            {pointsEarned > 0 && !rankUp && (
              <div className="points-notification">
                <p>You earned <strong>+{pointsEarned} points</strong> and <strong>💰 +{coinsEarned} coins</strong>!</p>
                <button className="btn btn-secondary" onClick={() => {
                  setPointsEarned(0)
                  setCoinsEarned(0)
                }}>Continue</button>
              </div>
            )}

            <div className="games-grid">
              {games[subjectName]?.map(game => (
                <div 
                  key={game.id} 
                  className={`game-card ${game.type === 'lesson' ? 'lesson-game' : ''}`} 
                  onClick={() => {
                    if (game.type === 'lesson') {
                      setLessonGameType(game.id)
                      setLessonGameActive(true)
                    } else if (game.id === 'math-speed') {
                      startMathSpeed()
                    } else if (game.id === 'word-builder') {
                      startWordBuilder()
                    } else if (game.id === 'element-match') {
                      startElementMatch()
                    }
                  }}
                >
                  <div className="game-icon">{game.icon}</div>
                  <h3>{game.name}</h3>
                  <p>{game.description}</p>
                  {game.type === 'lesson' && (
                    <span className="lesson-badge">Uses Your Completed Lessons</span>
                  )}
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="game-header">
              <h1 className="page-title">{games[subjectName]?.find(g => g.id === gameType)?.name}</h1>
              <div className="game-stats">
                <div className="stat">Score: <strong>{gameScore}</strong></div>
                <div className="stat">Time: <strong>{gameTime}s</strong></div>
              </div>
            </div>

            {gameType === 'math-speed' && (
              <div className="game-content">
                <div className="math-game">
                  <h2>{mathProblem.question} = ?</h2>
                  <form onSubmit={handleMathSubmit}>
                    <input
                      type="number"
                      value={mathInput}
                      onChange={(e) => setMathInput(e.target.value)}
                      autoFocus
                      className="math-input"
                    />
                    <button type="submit" className="btn btn-large">Submit</button>
                  </form>
                </div>
              </div>
            )}

            {gameType === 'word-builder' && (
              <div className="game-content">
                <div className="word-builder-game">
                  <div className="current-letter-display">
                    <h2>Current Letter: <span className="big-letter">{currentLetter}</span></h2>
                  </div>
                  <div className="word-builder-controls">
                    <button className="btn" onClick={handleAddLetter}>Add Letter</button>
                    <button className="btn" onClick={handleSubmitWord} disabled={currentWord.length < 3}>
                      Submit Word ({currentWord.length})
                    </button>
                  </div>
                  <div className="current-word">
                    <strong>Current Word:</strong> {currentWord || '(empty)'}
                  </div>
                  <div className="word-list">
                    <h3>Words Found ({wordBuilderWords.length}):</h3>
                    <div className="words">{wordBuilderWords.join(', ')}</div>
                  </div>
                </div>
              </div>
            )}

            {gameType === 'element-match' && (
              <div className="game-content">
                <div className="element-match-game">
                  <div className="elements-grid">
                    {elements.map((el, index) => (
                      <div
                        key={index}
                        className={`element-card ${el.flipped ? 'flipped' : ''} ${el.matched ? 'matched' : ''}`}
                        onClick={() => handleElementClick(index)}
                      >
                        {el.flipped || el.matched ? (
                          <div>
                            <div className="element-symbol">{el.symbol}</div>
                            <div className="element-name">{el.name}</div>
                          </div>
                        ) : (
                          <div className="card-back">?</div>
                        )}
                      </div>
                    ))}
                  </div>
                  <p>Matches: {matchedPairs}/{elementData.length}</p>
                </div>
              </div>
            )}

            {!gameActive && gameTime === 0 && (
              <div className="game-over">
                <h2>Game Over!</h2>
                <p>Final Score: {gameScore}</p>
                <p>Points Earned: {pointsEarned}</p>
                <button className="btn" onClick={() => {
                  setGameType(null)
                  setGameScore(0)
                  setGameTime(0)
                  setPointsEarned(0)
                }}>Play Again</button>
                <button className="btn btn-secondary" onClick={() => navigate(`/subject/${subjectName}`)}>Back to Menu</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Games
