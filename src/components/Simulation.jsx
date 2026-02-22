import { useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import './Simulation.css'

function Simulation({ theme, toggleTheme, setSubject }) {
  const navigate = useNavigate()
  const { subjectName } = useParams()
  const [graphData, setGraphData] = useState([])
  const [equation, setEquation] = useState('x')
  const [simulationMode, setSimulationMode] = useState('pendulum')
  const [time, setTime] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  
  // Math graph controls
  const [xMin, setXMin] = useState(-10)
  const [xMax, setXMax] = useState(10)
  const [step, setStep] = useState(0.5)
  
  // Science simulation controls
  const [pendulumLength, setPendulumLength] = useState(150)
  const [initialAngle, setInitialAngle] = useState(30)
  const [gravity, setGravity] = useState(9.8)
  const [velocity, setVelocity] = useState(20)
  const [launchAngle, setLaunchAngle] = useState(45)

  const generateGraphData = (eq) => {
    const data = []
    for (let x = xMin; x <= xMax; x += step) {
      let y
      try {
        // Simple equation parser
        const expr = eq.replace(/x/g, `(${x})`)
        y = eval(expr) // In production, use a proper expression parser
        if (isFinite(y)) {
          data.push({ x: parseFloat(x.toFixed(2)), y: parseFloat(y.toFixed(2)) })
        }
      } catch (e) {
        // Invalid equation
      }
    }
    setGraphData(data)
  }

  useEffect(() => {
    setSubject(subjectName)
    if (subjectName === 'math') {
      generateGraphData(equation)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectName, setSubject])

  useEffect(() => {
    if (subjectName === 'math') {
      generateGraphData(equation)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [equation, xMin, xMax, step, subjectName])

  useEffect(() => {
    if (subjectName === 'science' && simulationMode === 'pendulum' && isPlaying) {
      const interval = setInterval(() => {
        setTime(prev => prev + 0.1)
      }, 100)
      return () => clearInterval(interval)
    }
  }, [subjectName, simulationMode, isPlaying])

  const handleEquationChange = (e) => {
    setEquation(e.target.value)
  }

  const presetEquations = [
    { label: 'Linear: y = x', value: 'x' },
    { label: 'Quadratic: y = x²', value: 'x*x' },
    { label: 'Cubic: y = x³', value: 'x*x*x' },
    { label: 'Parabola: y = x² - 4', value: 'x*x - 4' },
    { label: 'Sine: y = sin(x)', value: 'Math.sin(x)' }
  ]

  const getPendulumPosition = () => {
    const period = 2 * Math.PI * Math.sqrt(pendulumLength / (gravity * 10)) // Scale for visualization
    const angle = initialAngle * Math.sin((2 * Math.PI / period) * time)
    return angle
  }

  const getProjectileData = () => {
    const data = []
    const v0 = velocity
    const angle = launchAngle * Math.PI / 180
    const g = 9.8
    
    const maxTime = (2 * v0 * Math.sin(angle)) / g
    
    for (let t = 0; t <= maxTime; t += 0.1) {
      const x = v0 * Math.cos(angle) * t
      const y = v0 * Math.sin(angle) * t - 0.5 * g * t * t
      if (y >= 0) {
        data.push({ x: parseFloat(x.toFixed(2)), y: parseFloat(y.toFixed(2)) })
      }
    }
    return data
  }
  
  const maxHeight = () => {
    const angle = launchAngle * Math.PI / 180
    return ((velocity * Math.sin(angle)) ** 2) / (2 * 9.8)
  }
  
  const range = () => {
    const angle = launchAngle * Math.PI / 180
    return ((velocity ** 2) * Math.sin(2 * angle)) / 9.8
  }

  if (subjectName === 'math') {
    return (
      <div className="simulation-page">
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
          <h1 className="page-title">Graph Explorer</h1>
          <p className="page-subtitle">Visualize mathematical functions</p>

          <div className="simulation-controls card">
            <h3>Enter an Equation</h3>
            <div className="equation-input-group">
              <label>y =</label>
              <input
                type="text"
                value={equation}
                onChange={handleEquationChange}
                placeholder="x, x*x, sin(x), etc."
                className="equation-input"
              />
            </div>
            <div className="preset-buttons">
              {presetEquations.map((preset, index) => (
                <button
                  key={index}
                  className="btn btn-secondary"
                  onClick={() => {
                    setEquation(preset.value)
                  }}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="graph-settings">
              <h4>Graph Settings</h4>
              <div className="control-group">
                <label>X Minimum: {xMin}</label>
                <input
                  type="range"
                  min="-20"
                  max="0"
                  value={xMin}
                  onChange={(e) => setXMin(parseFloat(e.target.value))}
                  className="slider"
                />
              </div>
              <div className="control-group">
                <label>X Maximum: {xMax}</label>
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={xMax}
                  onChange={(e) => setXMax(parseFloat(e.target.value))}
                  className="slider"
                />
              </div>
              <div className="control-group">
                <label>Step Size: {step}</label>
                <input
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.1"
                  value={step}
                  onChange={(e) => setStep(parseFloat(e.target.value))}
                  className="slider"
                />
              </div>
            </div>
          </div>

          <div className="graph-container card">
            <h3>Graph</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={graphData}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#404040' : '#e0e0e0'} />
                <XAxis dataKey="x" stroke={theme === 'dark' ? '#b0b0b0' : '#666666'} />
                <YAxis stroke={theme === 'dark' ? '#b0b0b0' : '#666666'} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: theme === 'dark' ? '#2d2d2d' : '#ffffff',
                    border: `1px solid ${theme === 'dark' ? '#404040' : '#e0e0e0'}`,
                    color: theme === 'dark' ? '#ffffff' : '#1a1a1a'
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="y" 
                  stroke={subjectName === 'math' ? '#3b82f6' : '#10b981'} 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    )
  }

  if (subjectName === 'science') {
    const pendulumAngle = getPendulumPosition()
    const projectileData = getProjectileData()

    return (
      <div className="simulation-page">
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
          <h1 className="page-title">Science Simulation</h1>
          <p className="page-subtitle">Explore scientific concepts interactively</p>

          <div className="simulation-controls card">
            <h3>Select Simulation</h3>
            <div className="simulation-tabs">
              <button
                className={`simulation-tab ${simulationMode === 'pendulum' ? 'active' : ''}`}
                onClick={() => setSimulationMode('pendulum')}
              >
                Pendulum Motion
              </button>
              <button
                className={`simulation-tab ${simulationMode === 'projectile' ? 'active' : ''}`}
                onClick={() => setSimulationMode('projectile')}
              >
                Projectile Motion
              </button>
            </div>
          </div>

          {simulationMode === 'pendulum' && (
            <>
              <div className="simulation-controls card">
                <h3>Pendulum Controls</h3>
                <div className="control-group">
                  <label>Length: {pendulumLength}px</label>
                  <input
                    type="range"
                    min="50"
                    max="250"
                    value={pendulumLength}
                    onChange={(e) => {
                      setPendulumLength(parseFloat(e.target.value))
                      setTime(0)
                    }}
                    className="slider"
                  />
                </div>
                <div className="control-group">
                  <label>Initial Angle: {initialAngle}°</label>
                  <input
                    type="range"
                    min="5"
                    max="80"
                    value={initialAngle}
                    onChange={(e) => {
                      setInitialAngle(parseFloat(e.target.value))
                      setTime(0)
                    }}
                    className="slider"
                  />
                </div>
                <div className="control-group">
                  <label>Gravity: {gravity.toFixed(1)} m/s²</label>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    step="0.1"
                    value={gravity}
                    onChange={(e) => {
                      setGravity(parseFloat(e.target.value))
                      setTime(0)
                    }}
                    className="slider"
                  />
                </div>
                <div className="simulation-buttons">
                  <button className="btn" onClick={() => {
                    setIsPlaying(!isPlaying)
                    if (!isPlaying) setTime(0)
                  }}>
                    {isPlaying ? '⏸ Pause' : '▶ Play'}
                  </button>
                  <button className="btn btn-secondary" onClick={() => {
                    setTime(0)
                    setIsPlaying(true)
                  }}>
                    🔄 Reset
                  </button>
                </div>
              </div>
              <div className="simulation-content card">
                <h3>Simple Pendulum</h3>
                <p>Watch the pendulum swing back and forth! Adjust the controls to see how different parameters affect the motion.</p>
                <div className="pendulum-container">
                  <svg width="400" height="400" viewBox="0 0 400 400" className="pendulum-svg">
                    <line x1="200" y1="50" x2={200 + pendulumLength * Math.sin(pendulumAngle * Math.PI / 180)} y2={50 + pendulumLength * Math.cos(pendulumAngle * Math.PI / 180)} stroke={theme === 'dark' ? '#404040' : '#666666'} strokeWidth="3" />
                    <circle 
                      cx={200 + pendulumLength * Math.sin(pendulumAngle * Math.PI / 180)} 
                      cy={50 + pendulumLength * Math.cos(pendulumAngle * Math.PI / 180)} 
                      r="20" 
                      fill="#10b981"
                    />
                    <line x1="200" y1="50" x2="200" y2="350" stroke={theme === 'dark' ? '#404040' : '#e0e0e0'} strokeWidth="2" strokeDasharray="5,5" />
                  </svg>
                </div>
                <div className="simulation-info">
                  <p><strong>Current Angle:</strong> {pendulumAngle.toFixed(1)}°</p>
                  <p><strong>Time:</strong> {time.toFixed(1)}s</p>
                  <p><strong>Period:</strong> {(2 * Math.PI * Math.sqrt(pendulumLength / (gravity * 10))).toFixed(2)}s</p>
                </div>
              </div>
            </>
          )}

          {simulationMode === 'projectile' && (
            <>
              <div className="simulation-controls card">
                <h3>Projectile Controls</h3>
                <div className="control-group">
                  <label>Initial Velocity: {velocity} m/s</label>
                  <input
                    type="range"
                    min="5"
                    max="50"
                    value={velocity}
                    onChange={(e) => setVelocity(parseFloat(e.target.value))}
                    className="slider"
                  />
                </div>
                <div className="control-group">
                  <label>Launch Angle: {launchAngle}°</label>
                  <input
                    type="range"
                    min="0"
                    max="90"
                    value={launchAngle}
                    onChange={(e) => setLaunchAngle(parseFloat(e.target.value))}
                    className="slider"
                  />
                </div>
                <p className="control-hint">💡 Tip: Try different angles to see how it affects the trajectory!</p>
              </div>
              <div className="simulation-content card">
                <h3>Projectile Motion</h3>
                <p>Adjust the velocity and launch angle to see how they affect the projectile's trajectory.</p>
                <div className="graph-container">
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={projectileData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#404040' : '#e0e0e0'} />
                      <XAxis dataKey="x" label={{ value: 'Distance (m)', position: 'insideBottom', offset: -5 }} stroke={theme === 'dark' ? '#b0b0b0' : '#666666'} />
                      <YAxis label={{ value: 'Height (m)', angle: -90, position: 'insideLeft' }} stroke={theme === 'dark' ? '#b0b0b0' : '#666666'} />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: theme === 'dark' ? '#2d2d2d' : '#ffffff',
                          border: `1px solid ${theme === 'dark' ? '#404040' : '#e0e0e0'}`,
                          color: theme === 'dark' ? '#ffffff' : '#1a1a1a'
                        }}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="y" 
                        stroke="#10b981" 
                        strokeWidth={2}
                        dot={{ fill: '#10b981', r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="simulation-info">
                  <p><strong>Initial Velocity:</strong> {velocity} m/s</p>
                  <p><strong>Launch Angle:</strong> {launchAngle}°</p>
                  <p><strong>Max Height:</strong> {maxHeight().toFixed(2)} m</p>
                  <p><strong>Range:</strong> {range().toFixed(2)} m</p>
                  <p><strong>Flight Time:</strong> {((2 * velocity * Math.sin(launchAngle * Math.PI / 180)) / 9.8).toFixed(2)} s</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    )
  }

  return null
}

export default Simulation
