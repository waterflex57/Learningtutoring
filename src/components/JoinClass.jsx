import { useState } from 'react'
import './JoinClass.css'

function JoinClass({ user, onClose, onJoin }) {
  const [classCode, setClassCode] = useState('')
  const [error, setError] = useState('')

  const handleJoinClass = (e) => {
    e.preventDefault()
    setError('')

    if (!classCode.trim()) {
      setError('Please enter a class code')
      return
    }

    const code = classCode.toUpperCase().trim()
    const allClasses = JSON.parse(localStorage.getItem('classes') || '[]')
    const classToJoin = allClasses.find(c => c.code === code)

    if (!classToJoin) {
      setError('Invalid class code. Please check and try again.')
      return
    }

    // Check if student is already in the class
    if (classToJoin.students && classToJoin.students.includes(user.username)) {
      setError('You are already in this class.')
      return
    }

    // Add student to class
    const updatedClasses = allClasses.map(c => {
      if (c.id === classToJoin.id) {
        return {
          ...c,
          students: [...(c.students || []), user.username]
        }
      }
      return c
    })
    localStorage.setItem('classes', JSON.stringify(updatedClasses))

    // Add class to student's class list
    const userKey = `user-${user.username}`
    const userData = JSON.parse(localStorage.getItem(userKey) || '{}')
    if (!userData.classes) {
      userData.classes = []
    }
    if (!userData.classes.includes(classToJoin.id)) {
      userData.classes.push(classToJoin.id)
      localStorage.setItem(userKey, JSON.stringify(userData))
    }

    setClassCode('')
    if (onJoin) onJoin()
    onClose()
    alert(`Successfully joined ${classToJoin.name}!`)
  }

  return (
    <div className="join-class-overlay">
      <div className="join-class-modal">
        <div className="join-class-header">
          <h2>Join a Class</h2>
          <button className="btn-close" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleJoinClass} className="join-class-form">
          <div className="form-group">
            <label>Enter Class Code</label>
            <input
              type="text"
              value={classCode}
              onChange={(e) => setClassCode(e.target.value.toUpperCase())}
              placeholder="ABCD12"
              maxLength="6"
              className={error ? 'error' : ''}
            />
            {error && <p className="error-message">{error}</p>}
            <p className="form-help-text">Ask your teacher for the 6-character class code</p>
          </div>
          <div className="join-class-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-large">
              Join Class
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default JoinClass

