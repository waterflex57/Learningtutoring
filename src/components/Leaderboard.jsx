import { useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getRankInfo, formatRank } from '../utils/ranking'
import './Leaderboard.css'

function Leaderboard({ theme, toggleTheme, setSubject, user }) {
  const navigate = useNavigate()
  const { subjectName } = useParams()
  const [leaderboard, setLeaderboard] = useState([])

  useEffect(() => {
    setSubject(subjectName)
    loadLeaderboard()
  }, [subjectName, setSubject])

  const loadLeaderboard = () => {
    const leaderboardKey = `leaderboard-${subjectName}`
    const data = JSON.parse(localStorage.getItem(leaderboardKey) || '[]')
    setLeaderboard(data)
  }

  const getUserRank = () => {
    const userKey = `user-${user.username}`
    const userData = JSON.parse(localStorage.getItem(userKey) || '{}')
    const points = userData[`${subjectName}Points`] || 0
    const rankInfo = getRankInfo(points)
    return { points, rankInfo }
  }

  const userRank = getUserRank()
  const userPosition = leaderboard.findIndex(entry => entry.username === user.username) + 1

  const getTrophyEmoji = (position) => {
    if (position === 1) return '🥇'
    if (position === 2) return '🥈'
    if (position === 3) return '🥉'
    return `#${position}`
  }

  return (
    <div className="leaderboard-page">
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
        <h1 className="page-title">Leaderboard</h1>
        <p className="page-subtitle">{subjectName.charAt(0).toUpperCase() + subjectName.slice(1)} Rankings</p>

        <div className="user-rank-card">
          <h2>Your Rank</h2>
          <div className="user-rank-info">
            <div className="rank-display">
              <span className="rank-tier" style={{ color: userRank.rankInfo.color }}>
                {formatRank(userRank.rankInfo)}
              </span>
            </div>
            <div className="rank-details">
              <p><strong>Position:</strong> {userPosition || 'Unranked'}</p>
              <p><strong>Points:</strong> {userRank.points}</p>
              <p><strong>Progress to Next Tier:</strong> {userRank.rankInfo.progress.toFixed(1)}%</p>
            </div>
          </div>
          {userRank.rankInfo.nextTier && (
            <div className="progress-bar-container">
              <div 
                className="progress-bar" 
                style={{ width: `${userRank.rankInfo.progress}%` }}
              ></div>
            </div>
          )}
        </div>

        <div className="leaderboard-table">
          <h2>Top Players</h2>
          {leaderboard.length === 0 ? (
            <p className="no-entries">No entries yet. Be the first to earn points!</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Username</th>
                  <th>Rank</th>
                  <th>Points</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.slice(0, 50).map((entry, index) => {
                  const rankInfo = getRankInfo(entry.points)
                  const isCurrentUser = entry.username === user.username
                  return (
                    <tr key={index} className={isCurrentUser ? 'current-user' : ''}>
                      <td className="rank-position">{getTrophyEmoji(index + 1)}</td>
                      <td className="username">{entry.username}{isCurrentUser && ' (You)'}</td>
                      <td>
                        <span className="rank-badge" style={{ color: rankInfo.color }}>
                          {formatRank(rankInfo)}
                        </span>
                      </td>
                      <td className="points">{entry.points}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

export default Leaderboard
