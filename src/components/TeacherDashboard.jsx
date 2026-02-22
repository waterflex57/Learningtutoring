import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import ClassManagement from './ClassManagement'
import Tutorial from './Tutorial'
import './TeacherDashboard.css'

function TeacherDashboard({ user, onLogout, theme, toggleTheme }) {
  const navigate = useNavigate()
  const [assignments, setAssignments] = useState([])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [showClassManagement, setShowClassManagement] = useState(false)
  const [showTutorial, setShowTutorial] = useState(false)
  const [classes, setClasses] = useState([])
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    subject: 'math',
    dueDate: '',
    classId: ''
  })

  useEffect(() => {
    loadAssignments()
    loadClasses()
    
    // Show tutorial on first visit
    const userKey = `user-${user.username}`
    const userData = JSON.parse(localStorage.getItem(userKey) || '{}')
    if (!userData.tutorialShown) {
      setShowTutorial(true)
    }
  }, [])

  const loadClasses = () => {
    const allClasses = JSON.parse(localStorage.getItem('classes') || '[]')
    const teacherClasses = allClasses.filter(c => c.teacherUsername === user.username)
    setClasses(teacherClasses)
  }

  const loadAssignments = () => {
    const allAssignments = JSON.parse(localStorage.getItem('assignments') || '[]')
    const teacherAssignments = allAssignments.filter(a => a.teacherUsername === user.username)
    setAssignments(teacherAssignments)
  }

  const getStudentsInClass = (classId) => {
    const allClasses = JSON.parse(localStorage.getItem('classes') || '[]')
    const classItem = allClasses.find(c => c.id === classId)
    return classItem?.students || []
  }

  const handleCreateAssignment = (e) => {
    e.preventDefault()
    if (!formData.title || !formData.dueDate || !formData.classId) {
      alert('Please fill in title, due date, and select a class')
      return
    }

    const studentUsernames = getStudentsInClass(formData.classId)

    const newAssignment = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      subject: formData.subject,
      dueDate: formData.dueDate,
      classId: formData.classId,
      teacherUsername: user.username,
      teacherEmail: user.email,
      createdAt: new Date().toISOString(),
      students: studentUsernames,
      submissions: {}
    }

    const allAssignments = JSON.parse(localStorage.getItem('assignments') || '[]')
    allAssignments.push(newAssignment)
    localStorage.setItem('assignments', JSON.stringify(allAssignments))

    // Add assignment to each student's assignment list
    studentUsernames.forEach(studentUsername => {
      const studentKey = `user-${studentUsername}`
      const studentData = JSON.parse(localStorage.getItem(studentKey) || '{}')
      if (!studentData.assignments) {
        studentData.assignments = []
      }
      if (!studentData.assignments.includes(newAssignment.id)) {
        studentData.assignments.push(newAssignment.id)
        localStorage.setItem(studentKey, JSON.stringify(studentData))
      }
    })

    loadAssignments()
    setShowCreateForm(false)
    setFormData({ title: '', description: '', subject: 'math', dueDate: '', classId: '' })
    alert('Assignment created successfully!')
  }

  const handleDeleteAssignment = (assignmentId) => {
    if (window.confirm('Are you sure you want to delete this assignment?')) {
      const allAssignments = JSON.parse(localStorage.getItem('assignments') || '[]')
      const updatedAssignments = allAssignments.filter(a => a.id !== assignmentId)
      localStorage.setItem('assignments', JSON.stringify(updatedAssignments))
      loadAssignments()
    }
  }

  const getSubmissionCount = (assignment) => {
    return Object.keys(assignment.submissions || {}).length
  }

  return (
    <div className="teacher-dashboard">
      <header className="header">
        <div className="header-left">
          <h1 className="logo">Teacher Dashboard</h1>
          <span className="user-greeting">Welcome, {user?.username}!</span>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={() => setShowTutorial(true)}>
            ❓ Tutorial
          </button>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>
          <button className="btn btn-secondary" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="container">
        <div className="dashboard-header">
          <h2 className="page-title">Teacher Dashboard</h2>
          <div className="dashboard-actions">
            <button className="btn btn-secondary" onClick={() => setShowClassManagement(true)}>
              🎓 Manage Classes
            </button>
            <button className="btn" onClick={() => setShowCreateForm(!showCreateForm)}>
              {showCreateForm ? 'Cancel' : '+ Create Assignment'}
            </button>
          </div>
        </div>

        {showCreateForm && (
          <div className="create-assignment-form">
            <h3>Create New Assignment</h3>
            <form onSubmit={handleCreateAssignment}>
              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows="4"
                />
              </div>
              <div className="form-group">
                <label>Subject *</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                >
                  <option value="math">Math</option>
                  <option value="reading">Reading</option>
                  <option value="science">Science</option>
                </select>
              </div>
              <div className="form-group">
                <label>Due Date *</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Class *</label>
                <select
                  value={formData.classId}
                  onChange={(e) => setFormData({ ...formData, classId: e.target.value })}
                  required
                >
                  <option value="">Select a class</option>
                  {classes.map(classItem => (
                    <option key={classItem.id} value={classItem.id}>
                      {classItem.name} ({getStudentsInClass(classItem.id).length} students)
                    </option>
                  ))}
                </select>
                {classes.length === 0 && (
                  <p className="form-help-text">No classes yet. Create a class first!</p>
                )}
              </div>
              <button type="submit" className="btn btn-large">Create Assignment</button>
            </form>
          </div>
        )}

        <div className="assignments-list">
          {assignments.length === 0 ? (
            <div className="empty-state">
              <p>No assignments yet. Create your first assignment!</p>
            </div>
          ) : (
            assignments.map(assignment => (
              <div key={assignment.id} className="assignment-card">
                <div className="assignment-header">
                  <div>
                    <h3>{assignment.title}</h3>
                    <p className="assignment-subject">{assignment.subject.charAt(0).toUpperCase() + assignment.subject.slice(1)}</p>
                  </div>
                  <button 
                    className="btn btn-danger" 
                    onClick={() => handleDeleteAssignment(assignment.id)}
                  >
                    Delete
                  </button>
                </div>
                {assignment.description && (
                  <p className="assignment-description">{assignment.description}</p>
                )}
                <div className="assignment-meta">
                  <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                  <span>Students: {assignment.students?.length || 0}</span>
                  <span>Submissions: {getSubmissionCount(assignment)}/{assignment.students?.length || 0}</span>
                </div>
                <div className="assignment-submissions">
                  <h4>Submissions:</h4>
                  {Object.keys(assignment.submissions || {}).length === 0 ? (
                    <p className="no-submissions">No submissions yet</p>
                  ) : (
                    <ul>
                      {Object.entries(assignment.submissions || {}).map(([studentUsername, submission]) => (
                        <li key={studentUsername}>
                          <strong>{studentUsername}</strong>: {submission.submitted ? 'Submitted' : 'In Progress'} 
                          {submission.submittedAt && ` (${new Date(submission.submittedAt).toLocaleDateString()})`}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      {showClassManagement && (
        <ClassManagement 
          user={user} 
          onClose={() => {
            setShowClassManagement(false)
            loadClasses()
          }} 
        />
      )}
      {showTutorial && (
        <Tutorial 
          user={user} 
          onClose={() => setShowTutorial(false)}
          theme={theme}
        />
      )}
    </div>
  )
}

export default TeacherDashboard

