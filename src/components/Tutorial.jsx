import { useState, useEffect } from 'react'
import './Tutorial.css'

function Tutorial({ user, onClose, theme }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [skipTutorial, setSkipTutorial] = useState(false)

  const studentTutorial = [
    {
      title: 'Welcome to LearnHub!',
      content: 'LearnHub helps you learn Math, Reading, and Science through interactive lessons, quizzes, games, and more!',
      icon: '🎓'
    },
    {
      title: 'Choose Your Subject',
      content: 'Start by selecting a subject (Math, Reading, or Science) from the home page. Each subject has its own learning path and activities.',
      icon: '📚'
    },
    {
      title: 'Learning Path',
      content: 'Follow the learning path to complete lessons in order. Each lesson has practice problems you need to solve to unlock the next lesson.',
      icon: '🛤️'
    },
    {
      title: 'Quizzes & Games',
      content: 'Take quizzes to test your knowledge and play games to earn points and coins! Both help you improve your rank.',
      icon: '🎮'
    },
    {
      title: 'Ranking System',
      content: 'Earn points by completing quizzes and games to rank up! Your rank shows your progress: Dirt → Stone → Bronze → Iron → Gold → Diamond → Crystal → Emerald → Master → Elite → Grandmaster. Points track your learning progress and help you compete on leaderboards!',
      icon: '⭐'
    },
    {
      title: 'Coins & Avatars',
      content: 'Earn coins from quizzes and games! Use coins to buy cool avatars from the Avatar Shop. Click your avatar in the header to visit the shop.',
      icon: '💰'
    },
    {
      title: 'Join Classes',
      content: 'Teachers can create classes and give you a class code. Use the "Join Class" button to enter the code and receive assignments.',
      icon: '🎓'
    },
    {
      title: 'Assignments',
      content: 'View and complete assignments from your teachers using the "Assignments" button. Submit your work before the due date!',
      icon: '📋'
    },
    {
      title: 'Leaderboards',
      content: 'Check the leaderboard to see how you rank against other students! Compete for the top spots in each subject.',
      icon: '🏆'
    },
    {
      title: 'Dark Mode',
      content: 'Toggle between light and dark mode using the theme button in the header. Choose what works best for you!',
      icon: '🌙'
    }
  ]

  const teacherTutorial = [
    {
      title: 'Welcome to LearnHub Teacher Dashboard!',
      content: 'As a teacher, you can create classes, assign work to students, and track their progress.',
      icon: '👩‍🏫'
    },
    {
      title: 'Create a Class',
      content: 'Click "Manage Classes" to create a new class. You\'ll get a unique class code to share with your students. Students use this code to join your class.',
      icon: '🎓'
    },
    {
      title: 'Share Class Codes',
      content: 'Each class has a 6-character code (like "ABCD12"). Students enter this code using the "Join Class" button on their home page. You can copy the code with the 📋 button.',
      icon: '📋'
    },
    {
      title: 'Create Assignments',
      content: 'Click "Create Assignment" to make a new assignment. Select the class, choose a subject, set a due date, and add a description. All students in that class will receive the assignment.',
      icon: '📝'
    },
    {
      title: 'View Submissions',
      content: 'See which students have submitted their assignments. Check submission counts and individual student submissions in your assignments list.',
      icon: '📊'
    },
    {
      title: 'Manage Your Classes',
      content: 'View all your classes, see how many students are in each class, and delete classes if needed. Students will be removed from deleted classes automatically.',
      icon: '⚙️'
    },
    {
      title: 'Track Progress',
      content: 'Monitor assignment completion rates and see which students have submitted their work. Use this to track student engagement.',
      icon: '📈'
    }
  ]

  const tutorialSteps = user?.role === 'teacher' ? teacherTutorial : studentTutorial

  useEffect(() => {
    // Mark tutorial as shown when component mounts (if not skipped)
    if (!skipTutorial && onClose) {
      const userKey = `user-${user.username}`
      const userData = JSON.parse(localStorage.getItem(userKey) || '{}')
      userData.tutorialShown = true
      localStorage.setItem(userKey, JSON.stringify(userData))
    }
  }, [skipTutorial, user, onClose])

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      handleFinish()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSkip = () => {
    // Mark tutorial as shown even when skipped
    const userKey = `user-${user.username}`
    const userData = JSON.parse(localStorage.getItem(userKey) || '{}')
    userData.tutorialShown = true
    localStorage.setItem(userKey, JSON.stringify(userData))
    
    setSkipTutorial(true)
    if (onClose) {
      onClose()
    }
  }

  const step = tutorialSteps[currentStep]
  const progress = ((currentStep + 1) / tutorialSteps.length) * 100

  return (
    <div className="tutorial-overlay">
      <div className="tutorial-modal">
        <div className="tutorial-header">
          <div className="tutorial-progress-bar">
            <div 
              className="tutorial-progress-fill" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="tutorial-header-content">
            <span className="tutorial-step-indicator">
              Step {currentStep + 1} of {tutorialSteps.length}
            </span>
            <button className="tutorial-skip-btn" onClick={handleSkip}>
              Skip Tutorial
            </button>
          </div>
        </div>

        <div className="tutorial-content">
          <div className="tutorial-icon">{step.icon}</div>
          <h2 className="tutorial-title">{step.title}</h2>
          <p className="tutorial-text">{step.content}</p>
        </div>

        <div className="tutorial-footer">
          <div className="tutorial-dots">
            {tutorialSteps.map((_, index) => (
              <button
                key={index}
                className={`tutorial-dot ${index === currentStep ? 'active' : ''}`}
                onClick={() => setCurrentStep(index)}
                aria-label={`Go to step ${index + 1}`}
              />
            ))}
          </div>
          <div className="tutorial-buttons">
            <button 
              className="btn btn-secondary" 
              onClick={handlePrevious}
              disabled={currentStep === 0}
            >
              Previous
            </button>
            <button 
              className="btn btn-large" 
              onClick={currentStep === tutorialSteps.length - 1 ? handleFinish : handleNext}
            >
              {currentStep === tutorialSteps.length - 1 ? 'Get Started!' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Tutorial

