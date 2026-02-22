import { useState, useEffect, useRef } from 'react'
import { getLessonQuestionsForGame } from '../utils/completedLessons'
import './SpaceRace.css'

const AVATARS = {
  'default': '👤', 'student': '🎓', 'scientist': '👨‍🔬', 'teacher': '👩‍🏫',
  'astronaut': '👨‍🚀', 'ninja': '🥷', 'wizard': '🧙', 'robot': '🤖',
  'alien': '👽', 'superhero': '🦸', 'dragon': '🐉', 'unicorn': '🦄',
  'phoenix': '🔥', 'crown': '👑', 'trophy': '🏆'
}

function SpaceRace({ user, subject, onGameEnd }) {
  const [questions, setQuestions] = useState([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [playerPosition, setPlayerPosition] = useState(0)
  const [enemyPosition, setEnemyPosition] = useState(0)
  const [fuel, setFuel] = useState(0) // Start with 0, earn during question phase
  const [score, setScore] = useState(0)
  const [gamePhase, setGamePhase] = useState('questions') // 'questions' or 'race'
  const [timeRemaining, setTimeRemaining] = useState(60)
  const [questionsAnswered, setQuestionsAnswered] = useState(0)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [raceActive, setRaceActive] = useState(false)
  const [avatar, setAvatar] = useState('default')
  const [avatarColor, setAvatarColor] = useState('#4a90e2')
  const [loading, setLoading] = useState(true)
  const raceIntervalRef = useRef(null)
  const timeIntervalRef = useRef(null)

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
      
      const lessonQuestions = getLessonQuestionsForGame(user.username, subject, 20)
      if (lessonQuestions.length === 0) {
        setLoading(false)
        return
      }
      setQuestions(lessonQuestions)
      setLoading(false)
    } catch (error) {
      console.error('Error loading game:', error)
      setLoading(false)
    }
  }, [user, subject])

  // Question phase timer (60 seconds)
  useEffect(() => {
    if (gamePhase !== 'questions' || loading) return
    
    timeIntervalRef.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          // Time's up! Start the race phase
          setGamePhase('race')
          setRaceActive(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => {
      if (timeIntervalRef.current) {
        clearInterval(timeIntervalRef.current)
        timeIntervalRef.current = null
      }
    }
  }, [gamePhase, loading])

  // Race progression - uses fuel
  useEffect(() => {
    if (gamePhase !== 'race' || !raceActive) {
      if (raceIntervalRef.current) {
        clearInterval(raceIntervalRef.current)
        raceIntervalRef.current = null
      }
      return
    }
    
    // Enemy moves forward constantly
    const enemyInterval = setInterval(() => {
      setEnemyPosition(prev => {
        const newPos = prev + 0.5
        if (newPos >= 100) {
          setRaceActive(false)
          setTimeout(() => {
            onGameEnd({ score, questions: questionsAnswered, correctAnswers, distance: playerPosition })
          }, 100)
          return 100
        }
        return newPos
      })
    }, 100)

    // Player moves forward if they have fuel
    raceIntervalRef.current = setInterval(() => {
      setFuel(prevFuel => {
        if (prevFuel <= 0) {
          setRaceActive(false)
          setTimeout(() => {
            onGameEnd({ score, questions: questionsAnswered, correctAnswers, distance: playerPosition })
          }, 100)
          return 0
        }
        
        // Consume fuel while racing
        const newFuel = Math.max(0, prevFuel - 0.2)
        
        // Player moves forward if they have fuel
        setPlayerPosition(prevPos => {
          if (newFuel > 0) {
            const newPos = Math.min(prevPos + 0.3, 100)
            if (newPos >= 100) {
              setRaceActive(false)
              setTimeout(() => {
                onGameEnd({ score: score + 500, questions: questionsAnswered, correctAnswers, distance: 100 })
              }, 100)
              return 100
            }
            return newPos
          }
          return prevPos
        })
        
        return newFuel
      })
    }, 100)

    return () => {
      clearInterval(enemyInterval)
      if (raceIntervalRef.current) {
        clearInterval(raceIntervalRef.current)
        raceIntervalRef.current = null
      }
    }
  }, [gamePhase, raceActive, score, questionsAnswered, correctAnswers, playerPosition, onGameEnd])

  const handleAnswer = (answerIndex) => {
    if (gamePhase !== 'questions' || selectedAnswer !== null) return
    
    const currentQuestion = questions[currentQuestionIndex]
    if (!currentQuestion) return
    
    const isCorrect = answerIndex === currentQuestion.correct
    
    setSelectedAnswer(answerIndex)
    setQuestionsAnswered(prev => prev + 1)
    
    setTimeout(() => {
      if (isCorrect) {
        // Correct answer - gain fuel and points
        const fuelGained = 25 + Math.floor(questionsAnswered / 2) * 3 // More fuel as you progress
        setFuel(prev => prev + fuelGained)
        setScore(prev => prev + 100)
        setCorrectAnswers(prev => prev + 1)
      } else {
        // Wrong answer - small fuel penalty
        setFuel(prev => Math.max(0, prev - 5))
      }
      
      // Move to next question (only if still in question phase)
      if (gamePhase === 'questions') {
        if (currentQuestionIndex < questions.length - 1) {
          setCurrentQuestionIndex(prev => prev + 1)
        } else {
          // Get more questions if available
          try {
            const moreQuestions = getLessonQuestionsForGame(user.username, subject, 10)
            if (moreQuestions.length > 0) {
              setQuestions(prev => [...prev, ...moreQuestions])
              setCurrentQuestionIndex(prev => prev + 1)
            } else {
              // No more questions, loop back to start
              setCurrentQuestionIndex(0)
            }
          } catch (e) {
            console.error('Error getting more questions:', e)
            setCurrentQuestionIndex(0)
          }
        }
      }
      
      setSelectedAnswer(null)
    }, 1000)
  }

  const currentQuestion = questions[currentQuestionIndex]

  if (loading) {
    return (
      <div className="space-race">
        <div className="game-message">
          <h2>Loading Game...</h2>
        </div>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="space-race">
        <div className="game-message">
          <h2>No Completed Lessons</h2>
          <p>Complete at least one lesson to play this game!</p>
          <button className="btn" onClick={() => onGameEnd({ score: 0, questions: 0, correctAnswers: 0 })}>
            Go Back
          </button>
        </div>
      </div>
    )
  }

  if (gamePhase === 'race' && !raceActive) {
    const won = playerPosition >= 100
    return (
      <div className="space-race">
        <div className="game-over">
          <h2>{won ? '🏆 Victory!' : fuel <= 0 ? '⛽ Out of Fuel!' : 'Race Complete!'}</h2>
          <p>Final Score: {score}</p>
          <p>Questions Answered: {questionsAnswered}</p>
          <p>Correct Answers: {correctAnswers}/{questionsAnswered}</p>
          <p>Distance Traveled: {Math.floor(playerPosition)}%</p>
          <p>Fuel Collected: {Math.floor(fuel)}</p>
          <button className="btn" onClick={() => onGameEnd({ score, questions: questionsAnswered, correctAnswers, distance: playerPosition })}>
            Continue
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-race">
      {gamePhase === 'questions' && (
        <>
          <div className="race-stats">
            <div className="stat">
              <span className="stat-label">Time Left:</span>
              <span className="stat-value timer-value" style={{ color: timeRemaining <= 10 ? '#ef4444' : '#fff' }}>
                {timeRemaining}s
              </span>
            </div>
            <div className="stat">
              <span className="stat-label">Score:</span>
              <span className="stat-value">{score}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Fuel Collected:</span>
              <span className="stat-value fuel-bar">
                <div className="fuel-fill" style={{ width: `${Math.min(fuel, 200)}%` }}></div>
                <span className="fuel-text">{Math.floor(fuel)}</span>
              </span>
            </div>
            <div className="stat">
              <span className="stat-label">Correct:</span>
              <span className="stat-value">{correctAnswers}/{questionsAnswered}</span>
            </div>
          </div>

          <div className="fuel-hint">
            ⏱️ Answer as many questions as possible in 60 seconds! Correct answers give fuel for the race!
          </div>

          {currentQuestion && (
            <div className="question-panel">
              <div className="question-header">
                <h3>{currentQuestion.question}</h3>
                <div className="question-info">
                  Question {currentQuestionIndex + 1} • 
                  Correct: {correctAnswers}/{questionsAnswered} • 
                  Fuel: {Math.floor(fuel)}
                </div>
              </div>
              <div className="answer-grid">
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
                    disabled={selectedAnswer !== null || gamePhase !== 'questions'}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {timeRemaining <= 10 && timeRemaining > 0 && (
            <div className="time-warning">
              ⚠️ {timeRemaining} seconds remaining!
            </div>
          )}
        </>
      )}

      {gamePhase === 'race' && (
        <>
          <div className="race-stats">
            <div className="stat">
              <span className="stat-label">Score:</span>
              <span className="stat-value">{score}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Fuel:</span>
              <span className="stat-value fuel-bar">
                <div className="fuel-fill" style={{ width: `${Math.min((fuel / 200) * 100, 100)}%` }}></div>
                <span className="fuel-text">{Math.floor(fuel)}</span>
              </span>
            </div>
            <div className="stat">
              <span className="stat-label">Progress:</span>
              <span className="stat-value">{Math.floor(playerPosition)}%</span>
            </div>
            <div className="stat">
              <span className="stat-label">Correct:</span>
              <span className="stat-value">{correctAnswers}/{questionsAnswered}</span>
            </div>
          </div>

          <div className="race-hint">
            🏁 Race! Use your collected fuel to go as far as possible!
          </div>

          <div className="race-track">
            <div className="finish-line" style={{ left: '95%' }}>
              <div className="flag">🏁</div>
            </div>
            
            {/* Progress bar background */}
            <div className="track-background">
              <div className="track-fill" style={{ width: `${playerPosition}%` }}></div>
            </div>
            
            <div 
              className="player-ship"
              style={{ 
                left: `${playerPosition}%`,
                backgroundColor: avatarColor
              }}
            >
              <div className="ship-avatar">{AVATARS[avatar] || '👤'}</div>
              <div className="ship-label">You</div>
              <div className="ship-flame">🔥</div>
            </div>
            
            <div 
              className="enemy-ship"
              style={{ left: `${enemyPosition}%` }}
            >
              <div className="ship-emoji">👾</div>
              <div className="ship-label">Enemy</div>
              <div className="ship-flame">🔥</div>
            </div>
          </div>

          {fuel <= 20 && fuel > 0 && (
            <div className="low-fuel-warning">
              ⚠️ Low Fuel!
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default SpaceRace
