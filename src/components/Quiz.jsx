import { useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { calculateQuizPoints, calculateCoins, addPoints, getRankInfo, formatRank } from '../utils/ranking'
import { generateQuiz } from '../utils/quizGenerator'
import './Quiz.css'

function Quiz({ theme, toggleTheme, setSubject, user }) {
  const navigate = useNavigate()
  const { subjectName } = useParams()
  const [currentQuiz, setCurrentQuiz] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [quizComplete, setQuizComplete] = useState(false)
  const [pointsEarned, setPointsEarned] = useState(0)
  const [coinsEarned, setCoinsEarned] = useState(0)
  const [rankUp, setRankUp] = useState(null)

  useEffect(() => {
    setSubject(subjectName)
    // Generate random quiz
    const quiz = generateQuiz(subjectName, 5)
    setCurrentQuiz(quiz)
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setQuizComplete(false)
  }, [subjectName, setSubject])

  const handleAnswerSelect = (index) => {
    if (showResult) return
    setSelectedAnswer(index)
  }

  const handleSubmit = () => {
    if (selectedAnswer === null) return
    if (selectedAnswer === currentQuiz[currentQuestion].correct) {
      setScore(score + 1)
    }
    setShowResult(true)
  }

  const handleNext = () => {
    if (currentQuestion < currentQuiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      handleFinishQuiz()
    }
  }

  const handleRestart = () => {
    const quiz = generateQuiz(subjectName, 5)
    setCurrentQuiz(quiz)
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setQuizComplete(false)
    setPointsEarned(0)
    setCoinsEarned(0)
    setRankUp(null)
  }

  const handleFinishQuiz = () => {
    const percentage = Math.round((score / currentQuiz.length) * 100)
    const points = calculateQuizPoints(score, currentQuiz.length)
    const coins = calculateCoins(score, currentQuiz.length, true)
    
    // Get current user points for this subject
    const userKey = `user-${user.username}`
    const userData = JSON.parse(localStorage.getItem(userKey) || '{}')
    const subjectPoints = userData[`${subjectName}Points`] || 0
    const currentCoins = userData.coins || 0
    
    // Calculate new rank
    const result = addPoints(subjectPoints, points, subjectName)
    setPointsEarned(points)
    setCoinsEarned(coins)
    
    // Save points, coins and rank
    if (result.rankedUp) {
      setRankUp({
        oldRank: formatRank(result.oldRank),
        newRank: formatRank(result.newRank),
        oldColor: result.oldRank.color,
        newColor: result.newRank.color
      })
    }
    
    // Update user data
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
    
    setQuizComplete(true)
  }

  if (quizComplete) {
    const percentage = Math.round((score / currentQuiz.length) * 100)
    const userKey = `user-${user.username}`
    const userData = JSON.parse(localStorage.getItem(userKey) || '{}')
    const currentRank = userData[`${subjectName}Rank`] || getRankInfo(0)
    
    return (
      <div className="quiz-page">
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
          <div className="quiz-result">
            <h1 className="page-title">Quiz Complete!</h1>
            <div className="score-circle">
              <div className="score-number">{score}/{currentQuiz.length}</div>
              <div className="score-percentage">{percentage}%</div>
            </div>
            {rankUp && (
              <div className="rank-up-notification" style={{ borderColor: rankUp.newColor }}>
                <h2 style={{ color: rankUp.newColor }}>🎉 RANK UP! 🎉</h2>
                <p><span style={{ color: rankUp.oldColor }}>{rankUp.oldRank}</span> → <span style={{ color: rankUp.newColor, fontWeight: 'bold' }}>{rankUp.newRank}</span></p>
              </div>
            )}
            <div className="points-earned">
              <p className="points-text">+{pointsEarned} Points!</p>
              <p className="coins-text">💰 +{coinsEarned} Coins!</p>
              <p className="current-rank">Current Rank: <span style={{ color: currentRank.color, fontWeight: 'bold' }}>{formatRank(currentRank)}</span></p>
              <p className="total-points">Total Points: {userData[`${subjectName}Points`] || 0}</p>
              <p className="total-coins">Total Coins: {userData.coins || 0}</p>
            </div>
            <p className="score-message">
              {percentage >= 80 ? '🌟 Excellent work!' : 
               percentage >= 60 ? '👍 Good job!' : 
               '💪 Keep practicing!'}
            </p>
            <div className="quiz-actions">
              <button className="btn" onClick={handleRestart}>Try Again</button>
              <button className="btn btn-secondary" onClick={() => navigate(`/subject/${subjectName}`)}>
                Back to Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Wait for quiz to load
  if (!currentQuiz || currentQuiz.length === 0) {
    return (
      <div className="quiz-page">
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
          <div className="spinner"></div>
          <p>Loading quiz...</p>
        </div>
      </div>
    )
  }

  const question = currentQuiz[currentQuestion]
  
  if (!question) {
    return (
      <div className="quiz-page">
        <header className="header">
          <div className="header-left">
            <button className="back-btn" onClick={() => navigate(`/subject/${subjectName}`)}>
              ← Back to {subjectName.charAt(0).toUpperCase() + subjectName.slice(1)}
            </button>
          </div>
        </header>
        <div className="container">
          <p>Error loading quiz. Please try again.</p>
          <button className="btn" onClick={() => {
            const quiz = generateQuiz(subjectName, 5)
            setCurrentQuiz(quiz)
            setCurrentQuestion(0)
          }}>Retry</button>
        </div>
      </div>
    )
  }

  return (
    <div className="quiz-page">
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
        <div className="quiz-progress">
          <div className="quiz-progress-bar">
            <div 
              className="quiz-progress-fill" 
              style={{ width: `${((currentQuestion + 1) / currentQuiz.length) * 100}%` }}
            ></div>
          </div>
          <p>Question {currentQuestion + 1} of {currentQuiz.length}</p>
        </div>

        <div className="quiz-card">
          <h2 className="quiz-question">{question.question}</h2>
          <div className="quiz-options">
            {question.options.map((option, index) => (
              <button
                key={index}
                className={`quiz-option ${
                  selectedAnswer === index ? 'selected' : ''
                } ${
                  showResult && index === question.correct ? 'correct' : ''
                } ${
                  showResult && selectedAnswer === index && index !== question.correct ? 'incorrect' : ''
                }`}
                onClick={() => handleAnswerSelect(index)}
                disabled={showResult}
              >
                {option}
              </button>
            ))}
          </div>

          {showResult && (
            <div className="quiz-feedback">
              {selectedAnswer === question.correct ? (
                <p className="feedback-correct">✓ Correct! Great job!</p>
              ) : (
                <p className="feedback-incorrect">
                  ✗ Incorrect. The correct answer is: {question.options[question.correct]}
                </p>
              )}
            </div>
          )}

          <div className="quiz-controls">
            {!showResult ? (
              <button 
                className="btn btn-large" 
                onClick={handleSubmit}
                disabled={selectedAnswer === null}
              >
                Submit Answer
              </button>
            ) : (
              <button className="btn btn-large" onClick={handleNext}>
                {currentQuestion < currentQuiz.length - 1 ? 'Next Question' : 'Finish Quiz'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Quiz
