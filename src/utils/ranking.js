// Ranking system with tiers and points
export const TIERS = [
  { name: 'Dirt', points: 0, color: '#8B4513' },
  { name: 'Stone', points: 100, color: '#808080' },
  { name: 'Bronze', points: 250, color: '#CD7F32' },
  { name: 'Iron', points: 500, color: '#C0C0C0' },
  { name: 'Gold', points: 1000, color: '#FFD700' },
  { name: 'Diamond', points: 2000, color: '#B9F2FF' },
  { name: 'Crystal', points: 3500, color: '#E0E0E0' },
  { name: 'Emerald', points: 5000, color: '#50C878' },
  { name: 'Master', points: 7500, color: '#9966CC', hasSubtiers: true },
  { name: 'Elite', points: 10000, color: '#FF6347', hasSubtiers: true },
  { name: 'Grandmaster', points: 15000, color: '#FF1493', hasSubtiers: true }
]

export const SUBTIERS = ['V', 'IV', 'III', 'II', 'I']

export function getRankInfo(points) {
  let currentTier = TIERS[0]
  let nextTier = TIERS[1]
  let tierIndex = 0
  
  // Find current tier
  for (let i = TIERS.length - 1; i >= 0; i--) {
    if (points >= TIERS[i].points) {
      currentTier = TIERS[i]
      tierIndex = i
      nextTier = TIERS[i + 1] || null
      break
    }
  }
  
  // Handle subtiers for Master, Elite, Grandmaster
  let subtier = null
  if (currentTier.hasSubtiers && nextTier) {
    const tierRange = nextTier.points - currentTier.points
    const pointsInTier = points - currentTier.points
    const subtierRange = tierRange / 5
    const subtierIndex = Math.floor(pointsInTier / subtierRange)
    subtier = SUBTIERS[Math.min(subtierIndex, 4)]
  }
  
  // Calculate progress to next tier
  let progress = 0
  let pointsToNext = 0
  if (nextTier) {
    if (currentTier.hasSubtiers) {
      const tierRange = nextTier.points - currentTier.points
      const pointsInTier = points - currentTier.points
      const subtierRange = tierRange / 5
      const currentSubtierIndex = Math.min(Math.floor(pointsInTier / subtierRange), 4)
      const currentSubtierStart = currentTier.points + (currentSubtierIndex * subtierRange)
      const nextSubtierStart = currentTier.points + ((currentSubtierIndex + 1) * subtierRange)
      pointsToNext = nextSubtierStart - points
      progress = ((points - currentSubtierStart) / (nextSubtierStart - currentSubtierStart)) * 100
      if (currentSubtierIndex === 4) {
        pointsToNext = nextTier.points - points
        progress = ((pointsInTier - (4 * subtierRange)) / subtierRange) * 100
      }
    } else {
      pointsToNext = nextTier.points - points
      progress = ((points - currentTier.points) / (nextTier.points - currentTier.points)) * 100
    }
  }
  
  return {
    tier: currentTier.name,
    subtier: subtier,
    points: points,
    color: currentTier.color,
    progress: Math.min(100, Math.max(0, progress)),
    pointsToNext: pointsToNext,
    nextTier: nextTier?.name || null
  }
}

export function addPoints(currentPoints, pointsToAdd, subject) {
  const newPoints = currentPoints + pointsToAdd
  const oldRank = getRankInfo(currentPoints)
  const newRank = getRankInfo(newPoints)
  
  // Check if ranked up
  const rankedUp = oldRank.tier !== newRank.tier || 
                   (oldRank.subtier && oldRank.subtier !== newRank.subtier)
  
  return {
    newPoints,
    oldRank,
    newRank,
    rankedUp
  }
}

export function calculateQuizPoints(score, totalQuestions) {
  const percentage = (score / totalQuestions) * 100
  let basePoints = 0
  
  if (percentage >= 90) basePoints = 50
  else if (percentage >= 80) basePoints = 40
  else if (percentage >= 70) basePoints = 30
  else if (percentage >= 60) basePoints = 20
  else basePoints = 10
  
  // Bonus for perfect score
  if (percentage === 100) basePoints += 20
  
  return basePoints
}

export function calculateCoins(score, totalQuestions, isQuiz = true) {
  const percentage = (score / totalQuestions) * 100
  let coins = 0
  
  if (isQuiz) {
    // Quiz coins
    if (percentage === 100) coins = 50
    else if (percentage >= 90) coins = 40
    else if (percentage >= 80) coins = 30
    else if (percentage >= 70) coins = 20
    else if (percentage >= 60) coins = 15
    else coins = 10
  } else {
    // Game coins (based on score)
    coins = Math.floor(score / 10) // 1 coin per 10 points
    coins = Math.min(coins, 100) // Cap at 100 coins per game
  }
  
  return coins
}

export function formatRank(rankInfo) {
  if (rankInfo.subtier) {
    return `${rankInfo.tier} ${rankInfo.subtier}`
  }
  return rankInfo.tier
}
