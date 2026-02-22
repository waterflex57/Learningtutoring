import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './StudentAssignments.css'

function StudentAssignments({ user, theme, toggleTheme }) {
  const navigate = useNavigate()
  const [assignments, setAssignments] = useState([])
  const [selectedAssignment, setSelectedAssignment] = useState(null)
  const [submission, setSubmission] = useState('')

  useEffect(() => {
    loadAssignments()
  }, [])

  const loadAssignments = () => {
    const userKey = `user-${user.username}`
    const userData = JSON.parse(localStorage.getItem(userKey) || '{}')
    const assignmentIds = userData.assignments || []
    const userClasses = userData.classes || []
    
    const allAssignments = JSON.parse(localStorage.getItem('assignments') || '[]')
    // Filter assignments: either in assignment list OR from user's classes
    const studentAssignments = allAssignments
      .filter(a => {
        // Assignment is directly assigned to student
        if (assignmentIds.includes(a.id)) return true
        // Assignment belongs to a class the student is in
        if (a.classId && userClasses.includes(a.classId)) return true
        return false
      })
      .map(assignment => {
        const submission = assignment.submissions?.[user.username] || {}
        return {
          ...assignment,
          submission: submission
        }
      })
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    
    setAssignments(studentAssignments)
  }

  const handleStartAssignment = (assignment) => {
    setSelectedAssignment(assignment)
    setSubmission(assignment.submission?.text || '')
  }

  const handleSubmitAssignment = () => {
    if (!submission.trim()) {
      alert('Please enter your submission')
      return
    }

    const allAssignments = JSON.parse(localStorage.getItem('assignments') || '[]')
    const assignmentIndex = allAssignments.findIndex(a => a.id === selectedAssignment.id)
    
    if (assignmentIndex !== -1) {
      if (!allAssignments[assignmentIndex].submissions) {
        allAssignments[assignmentIndex].submissions = {}
      }
      allAssignments[assignmentIndex].submissions[user.username] = {
        text: submission,
        submitted: true,
        submittedAt: new Date().toISOString()
      }
      localStorage.setItem('assignments', JSON.stringify(allAssignments))
      
      loadAssignments()
      setSelectedAssignment(null)
      setSubmission('')
      alert('Assignment submitted successfully!')
    }
  }

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date() && !selectedAssignment?.submission?.submitted
  }

  const getStatus = (assignment) => {
    if (assignment.submission?.submitted) {
      return { text: 'Submitted', class: 'submitted' }
    } else if (isOverdue(assignment.dueDate)) {
      return { text: 'Overdue', class: 'overdue' }
    } else {
      return { text: 'Pending', class: 'pending' }
    }
  }

  if (selectedAssignment) {
    const status = getStatus(selectedAssignment)
    return (
      <div className="student-assignments">
        <header className="header">
          <div className="header-left">
            <button className="back-btn" onClick={() => setSelectedAssignment(null)}>
              ← Back to Assignments
            </button>
          </div>
          <div className="header-actions">
            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
            </button>
          </div>
        </header>

        <div className="container">
          <div className="assignment-detail">
            <h1>{selectedAssignment.title}</h1>
            <div className="assignment-info">
              <span className={`status-badge ${status.class}`}>{status.text}</span>
              <span>Subject: {selectedAssignment.subject.charAt(0).toUpperCase() + selectedAssignment.subject.slice(1)}</span>
              <span>Due: {new Date(selectedAssignment.dueDate).toLocaleDateString()}</span>
            </div>
            {selectedAssignment.description && (
              <div className="assignment-description">
                <h3>Description</h3>
                <p>{selectedAssignment.description}</p>
              </div>
            )}
            <div className="submission-section">
              <h3>Your Submission</h3>
              <textarea
                value={submission}
                onChange={(e) => setSubmission(e.target.value)}
                placeholder="Enter your submission here..."
                rows="10"
                disabled={selectedAssignment.submission?.submitted}
              />
              {selectedAssignment.submission?.submitted ? (
                <p className="submitted-message">
                  ✓ Submitted on {new Date(selectedAssignment.submission.submittedAt).toLocaleDateString()}
                </p>
              ) : (
                <button className="btn btn-large" onClick={handleSubmitAssignment}>
                  Submit Assignment
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="student-assignments">
      <header className="header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate('/home')}>
            ← Back to Home
          </button>
        </div>
        <div className="header-actions">
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>
        </div>
      </header>

      <div className="container">
        <h1 className="page-title">My Assignments</h1>
        
        {assignments.length === 0 ? (
          <div className="empty-state">
            <p>No assignments yet. Your teacher will assign work here!</p>
          </div>
        ) : (
          <div className="assignments-grid">
            {assignments.map(assignment => {
              const status = getStatus(assignment)
              return (
                <div key={assignment.id} className="assignment-card">
                  <div className="assignment-card-header">
                    <h3>{assignment.title}</h3>
                    <span className={`status-badge ${status.class}`}>{status.text}</span>
                  </div>
                  <p className="assignment-subject">{assignment.subject.charAt(0).toUpperCase() + assignment.subject.slice(1)}</p>
                  {assignment.description && (
                    <p className="assignment-preview">{assignment.description.substring(0, 100)}...</p>
                  )}
                  <div className="assignment-footer">
                    <span className="due-date">Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                    <button 
                      className="btn" 
                      onClick={() => handleStartAssignment(assignment)}
                    >
                      {assignment.submission?.submitted ? 'View Submission' : 'Start Assignment'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default StudentAssignments

