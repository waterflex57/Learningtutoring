import { useState, useEffect } from 'react'
import { generateLessonQuestion } from '../utils/lessonQuestions'
import './LessonPractice.css'

function LessonPractice({ lessonId, subjectName, lessonTitle, lessonTopics, onProblemComplete, practiceCount }) {
  const [problem, setProblem] = useState(null)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showResult, setShowResult] = useState(false)

  useEffect(() => {
    // Generate a new problem specific to this lesson
    if (practiceCount < 5) {
      const newProblem = generateLessonQuestion(subjectName, lessonId, lessonTitle, lessonTopics || [])
      setProblem(newProblem)
      setSelectedAnswer(null)
      setShowResult(false)
    }
  }, [subjectName, lessonId, lessonTitle, lessonTopics])

  if (practiceCount >= 5) {
    return (
      <div className="practice-complete">
        <h3>✅ Practice Complete!</h3>
        <p>You've completed all 5 practice problems for this lesson.</p>
      </div>
    )
  }

  if (!problem) {
    return <div className="practice-loading">Loading problem...</div>
  }

  const needed = 5 - practiceCount

  const handleAnswerSelect = (index) => {
    if (showResult) return
    setSelectedAnswer(index)
  }

  const handleSubmit = () => {
    if (selectedAnswer === null) return
    setShowResult(true)
  }

  const handleNext = () => {
    const isCorrect = selectedAnswer === problem.correct
    
    if (isCorrect) {
      onProblemComplete()
      // Only generate new problem if we haven't reached 5 yet
      if (practiceCount + 1 < 5) {
        const newProblem = generateLessonQuestion(subjectName, lessonId, lessonTitle, lessonTopics || [])
        setProblem(newProblem)
        setSelectedAnswer(null)
        setShowResult(false)
      }
    } else {
      // Wrong answer - generate new problem to try again
      const newProblem = generateLessonQuestion(subjectName, lessonId, lessonTitle, lessonTopics || [])
      setProblem(newProblem)
      setSelectedAnswer(null)
      setShowResult(false)
    }
  }

  return (
    <div className="lesson-practice">
      <div className="practice-header">
        <h3>Practice Problems</h3>
        <div className="practice-progress">
          <span>Completed: {practiceCount}/5</span>
          <span className="practice-needed">Need {needed} more correct answer{needed !== 1 ? 's' : ''}</span>
        </div>
        <div className="practice-progress-bar">
          <div 
            className="practice-progress-fill" 
            style={{ width: `${(practiceCount / 5) * 100}%` }}
          ></div>
        </div>
      </div>
      <div className="practice-problem">
        <p className="problem-question">{problem.question}</p>
        <div className="problem-options">
          {problem.options.map((option, index) => (
            <button
              key={index}
              className={`problem-option ${
                selectedAnswer === index ? 'selected' : ''
              } ${
                showResult && index === problem.correct ? 'correct' : ''
              } ${
                showResult && selectedAnswer === index && index !== problem.correct ? 'incorrect' : ''
              }`}
              onClick={() => handleAnswerSelect(index)}
              disabled={showResult}
            >
              {option}
            </button>
          ))}
        </div>
        {showResult && (
          <div className="problem-feedback">
            {selectedAnswer === problem.correct ? (
              <p className="feedback-correct">✓ Correct! Great job!</p>
            ) : (
              <p className="feedback-incorrect">
                ✗ Incorrect. The correct answer is: {problem.options[problem.correct]}
              </p>
            )}
          </div>
        )}
        <div className="problem-controls">
          {!showResult ? (
            <button 
              className="btn" 
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
            >
              Submit Answer
            </button>
          ) : (
            <button className="btn" onClick={handleNext}>
              {selectedAnswer === problem.correct ? 'Next Problem' : 'Try Another Problem'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default LessonPractice
