import { useState, useEffect } from 'react'
import { getLessonQuestionsForGame } from '../utils/completedLessons'
import './QuizShow.css'

const AVATARS = {
  'default': '👤', 'student': '🎓', 'scientist': '👨‍🔬', 'teacher': '👩‍🏫',
  'astronaut': '👨‍🚀', 'ninja': '🥷', 'wizard': '🧙', 'robot': '🤖',
  'alien': '👽', 'superhero': '🦸', 'dragon': '🐉', 'unicorn': '🦄',
  'phoenix': '🔥', 'crown': '👑', 'trophy': '🏆'
}

function QuizShow({ user, subject, onGameEnd }) {
  const [questions, setQuestions] = useState([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [gameActive, setGameActive] = useState(true)
  const [avatar, setAvatar] = useState('default')
  const [avatarColor, setAvatarColor] = useState('#4a90e2')
  const [timeLeft, setTimeLeft] = useState(15)
  const [loading, setLoading] = useState(true)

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
      
      const lessonQuestions = getLessonQuestionsForGame(user.username, subject, 15)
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

  useEffect(() => {
    if (!gameActive || timeLeft === 0) return
    
    const timer = setTimeout(() => {
      if (timeLeft > 0) {
        setTimeLeft(timeLeft - 1)
      } else {
        handleTimeUp()
      }
    }, 1000)

    return () => clearTimeout(timer)
  }, [timeLeft, gameActive])

  const handleTimeUp = () => {
    setShowResult(true)
    setTimeout(() => {
      nextQuestion(false)
    }, 2000)
  }

  const handleAnswer = (answerIndex) => {
    if (!gameActive || selectedAnswer !== null || showResult) return
    
    const currentQuestion = questions[currentQuestionIndex]
    const isCorrect = answerIndex === currentQuestion.correct
    
    setSelectedAnswer(answerIndex)
    setShowResult(true)
    
    if (isCorrect) {
      const timeBonus = Math.floor(timeLeft * 10)
      setScore(prev => prev + 100 + timeBonus)
    }
    
    setTimeout(() => {
      nextQuestion(isCorrect)
    }, 2000)
  }

  const nextQuestion = (wasCorrect) => {
    setCurrentQuestionIndex(prev => {
      if (prev < questions.length - 1) {
        return prev + 1
      } else {
        setGameActive(false)
        setScore(prevScore => {
          onGameEnd({ score: prevScore, questions: prev + 1 })
          return prevScore
        })
        return prev
      }
    })
    setSelectedAnswer(null)
    setShowResult(false)
    setTimeLeft(15)
  }

  const currentQuestion = questions[currentQuestionIndex]

  if (loading) {
    return (
      <div className="quiz-show">
        <div className="game-message">
          <h2>Loading Game...</h2>
        </div>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="quiz-show">
        <div className="game-message">
          <h2>No Completed Lessons</h2>
          <p>Complete at least one lesson to play this game!</p>
          <button className="btn" onClick={() => onGameEnd({ score: 0, questions: 0 })}>
            Go Back
          </button>
        </div>
      </div>
    )
  }

  if (!currentQuestion) {
    return (
      <div className="quiz-show">
        <div className="game-message">
          <h2>Error Loading Question</h2>
          <button className="btn" onClick={() => onGameEnd({ score, questions: currentQuestionIndex })}>
            End Game
          </button>
        </div>
      </div>
    )
  }

  if (!gameActive) {
    return (
      <div className="quiz-show">
        <div className="game-over">
          <h2>Quiz Complete!</h2>
          <p>Final Score: {score}</p>
          <p>Questions Answered: {questions.length}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="quiz-show">
      <div className="quiz-header">
        <div className="quiz-host">
          <div 
            className="host-avatar"
            style={{ backgroundColor: avatarColor }}
          >
            {AVATARS[avatar] || '👤'}
          </div>
          <div className="host-name">Your Avatar</div>
        </div>
        <div className="quiz-stats">
          <div className="stat">Score: {score}</div>
          <div className="stat timer">⏱️ {timeLeft}s</div>
          <div className="stat">Question {currentQuestionIndex + 1}/{questions.length}</div>
        </div>
      </div>

      <div className="quiz-stage">
        <div className="question-card">
          <h2>{currentQuestion?.question}</h2>
        </div>

        <div className="answer-grid">
          {currentQuestion?.options.map((option, index) => (
            <button
              key={index}
              className={`answer-card ${
                showResult
                  ? selectedAnswer === index
                    ? index === currentQuestion.correct
                      ? 'correct'
                      : 'incorrect'
                    : index === currentQuestion.correct
                    ? 'correct-hint'
                    : ''
                  : ''
              }`}
              onClick={() => handleAnswer(index)}
              disabled={selectedAnswer !== null || timeLeft === 0 || showResult}
            >
              <div className="answer-letter">
                {String.fromCharCode(65 + index)}
              </div>
              <div className="answer-text">{option}</div>
            </button>
          ))}
        </div>

        {showResult && (
          <div className={`result-banner ${selectedAnswer === currentQuestion?.correct ? 'correct' : 'incorrect'}`}>
            {selectedAnswer === currentQuestion?.correct 
              ? `✅ Correct! +${100 + Math.floor(timeLeft * 10)} points`
              : '❌ Incorrect! The correct answer is highlighted.'}
          </div>
        )}
      </div>
    </div>
  )
}

export default QuizShow

