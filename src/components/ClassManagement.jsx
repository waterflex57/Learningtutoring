import { useState, useEffect } from 'react'
import './ClassManagement.css'

function ClassManagement({ user, onClose }) {
  const [classes, setClasses] = useState([])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [className, setClassName] = useState('')
  const [description, setDescription] = useState('')
  const [newClassCode, setNewClassCode] = useState(null)

  useEffect(() => {
    loadClasses()
  }, [])

  const loadClasses = () => {
    const allClasses = JSON.parse(localStorage.getItem('classes') || '[]')
    const teacherClasses = allClasses.filter(c => c.teacherUsername === user.username)
    setClasses(teacherClasses)
  }

  const generateClassCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let code = ''
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return code
  }

  const handleCreateClass = (e) => {
    e.preventDefault()
    if (!className.trim()) {
      alert('Please enter a class name')
      return
    }

    const classCode = generateClassCode()
    const newClass = {
      id: Date.now().toString(),
      name: className,
      description: description,
      code: classCode,
      teacherUsername: user.username,
      teacherEmail: user.email,
      createdAt: new Date().toISOString(),
      students: []
    }

    const allClasses = JSON.parse(localStorage.getItem('classes') || '[]')
    allClasses.push(newClass)
    localStorage.setItem('classes', JSON.stringify(allClasses))

    loadClasses()
    setShowCreateForm(false)
    setClassName('')
    setDescription('')
    setNewClassCode(classCode)
  }

  const handleDeleteClass = (classId) => {
    if (window.confirm('Are you sure you want to delete this class? This will remove all student enrollments.')) {
      const allClasses = JSON.parse(localStorage.getItem('classes') || '[]')
      const classToDelete = allClasses.find(c => c.id === classId)
      
      // Remove class from all students' class lists
      if (classToDelete && classToDelete.students) {
        classToDelete.students.forEach(studentUsername => {
          const studentKey = `user-${studentUsername}`
          const studentData = JSON.parse(localStorage.getItem(studentKey) || '{}')
          if (studentData.classes) {
            studentData.classes = studentData.classes.filter(cid => cid !== classId)
            localStorage.setItem(studentKey, JSON.stringify(studentData))
          }
        })
      }

      // Remove the class
      const updatedClasses = allClasses.filter(c => c.id !== classId)
      localStorage.setItem('classes', JSON.stringify(updatedClasses))

      // Remove assignments associated with this class
      const allAssignments = JSON.parse(localStorage.getItem('assignments') || '[]')
      const updatedAssignments = allAssignments.filter(a => a.classId !== classId)
      localStorage.setItem('assignments', JSON.stringify(updatedAssignments))

      loadClasses()
    }
  }

  const getStudentCount = (classItem) => {
    return classItem.students?.length || 0
  }

  return (
    <div className="class-management">
      <div className="class-management-header">
        <h2>Class Management</h2>
        <button className="btn-close" onClick={onClose}>✕</button>
      </div>

      <div className="class-management-content">
        {newClassCode && (
          <div className="new-class-code-display">
            <h3>Class Created Successfully!</h3>
            <p className="code-label-text">Your class code is:</p>
            <div className="code-display-large">{newClassCode}</div>
            <p className="code-instructions">Share this code with your students so they can join your class.</p>
            <button 
              className="btn btn-secondary" 
              onClick={() => {
                navigator.clipboard.writeText(newClassCode)
                alert('Class code copied to clipboard!')
              }}
            >
              📋 Copy Code
            </button>
            <button 
              className="btn" 
              onClick={() => setNewClassCode(null)}
              style={{ marginLeft: '1rem' }}
            >
              Continue
            </button>
          </div>
        )}
        <div className="classes-header">
          <h3>My Classes</h3>
          <button className="btn" onClick={() => setShowCreateForm(!showCreateForm)}>
            {showCreateForm ? 'Cancel' : '+ Create Class'}
          </button>
        </div>

        {showCreateForm && (
          <div className="create-class-form">
            <h4>Create New Class</h4>
            <form onSubmit={handleCreateClass}>
              <div className="form-group">
                <label>Class Name *</label>
                <input
                  type="text"
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  required
                  placeholder="e.g., Math 101, Science Period 2"
                />
              </div>
              <div className="form-group">
                <label>Description (optional)</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="3"
                  placeholder="Brief description of the class"
                />
              </div>
              <button type="submit" className="btn btn-large">Create Class</button>
            </form>
          </div>
        )}

        <div className="classes-list">
          {classes.length === 0 ? (
            <div className="empty-state">
              <p>No classes yet. Create your first class!</p>
            </div>
          ) : (
            classes.map(classItem => (
              <div key={classItem.id} className="class-card">
                <div className="class-card-header">
                  <div>
                    <h4>{classItem.name}</h4>
                    {classItem.description && (
                      <p className="class-description">{classItem.description}</p>
                    )}
                  </div>
                  <button 
                    className="btn btn-danger btn-small" 
                    onClick={() => handleDeleteClass(classItem.id)}
                  >
                    Delete
                  </button>
                </div>
                <div className="class-code-section">
                  <div className="class-code-display">
                    <span className="code-label">Class Code:</span>
                    <span className="class-code">{classItem.code}</span>
                    <button 
                      className="btn-copy"
                      onClick={() => {
                        navigator.clipboard.writeText(classItem.code)
                        alert('Class code copied to clipboard!')
                      }}
                      title="Copy to clipboard"
                    >
                      📋
                    </button>
                  </div>
                </div>
                <div className="class-stats">
                  <span>Students: {getStudentCount(classItem)}</span>
                  <span>Created: {new Date(classItem.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default ClassManagement

