import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import './ChessGame.css'

// Import chess.js statically - Vite handles this better
import { Chess } from 'chess.js'

const ELO_NAMES = {
  200: 'Beginner',
  600: 'Intermediate',
  1200: 'Advanced',
  1600: 'Advanced II',
  2000: 'Master',
  2400: 'Grandmaster'
}

const BOT_NAMES = {
  200: ['Chess Novice', 'Learning Buddy', 'Practice Partner', 'First Steps', 'Chess Learner'],
  600: ['Club Player', 'Weekend Warrior', 'Tactical Thinker', 'Strategic Mind', 'Improving Player'],
  1200: ['Expert Tactician', 'Position Master', 'Endgame Specialist', 'Opening Expert', 'All-Round Player'],
  1600: ['Advanced Strategist', 'Master Tactician', 'Positional Genius', 'Calculation Expert', 'Versatile Master'],
  2000: ['Master Strategist', 'Tactical Mastermind', 'Positional Wizard', 'Endgame Master', 'Grandmaster Style'],
  2400: ['Grandmaster Pro', 'Elite Master', 'Chess Legend', 'Perfection Seeker', 'Ultimate Challenge']
}

// Simple chess bot AI based on ELo rating
function makeBotMove(game, elo) {
  if (!game || !Chess) return null
  try {
    const moves = game.moves({ verbose: true })
    if (moves.length === 0) return null

    // Beginner: Random moves
    if (elo <= 200) {
      return moves[Math.floor(Math.random() * moves.length)]
    }

    // Intermediate: Prefer captures and checks
    if (elo <= 600) {
      const captures = moves.filter(m => m.captured)
      const checks = moves.filter(m => m.san.includes('+'))
      if (captures.length > 0 && Math.random() < 0.7) {
        return captures[Math.floor(Math.random() * captures.length)]
      }
      if (checks.length > 0 && Math.random() < 0.5) {
        return checks[Math.floor(Math.random() * checks.length)]
      }
      return moves[Math.floor(Math.random() * moves.length)]
    }

    // Advanced: Evaluate captures and piece values
    if (elo <= 1200) {
      const evaluateMove = (move) => {
        let score = 0
        if (move.captured) {
          const pieceValues = { 'p': 1, 'n': 3, 'b': 3, 'r': 5, 'q': 9, 'k': 0 }
          score += pieceValues[move.captured] || 0
        }
        if (move.san.includes('+')) score += 5
        if (move.san.includes('#')) score += 100
        return score
      }

      moves.sort((a, b) => evaluateMove(b) - evaluateMove(a))
      const topMoves = moves.slice(0, Math.max(3, Math.floor(moves.length * 0.3)))
      return topMoves[Math.floor(Math.random() * topMoves.length)]
    }

    // Advanced II: Better evaluation and look ahead
    if (elo <= 1600) {
      const evaluateMove = (move) => {
        let score = 0
        const pieceValues = { 'p': 1, 'n': 3, 'b': 3, 'r': 5, 'q': 9, 'k': 0 }
        if (move.captured) {
          score += pieceValues[move.captured] || 0
        }
        if (move.san.includes('+')) score += 10
        if (move.san.includes('#')) score += 1000
        // Prefer center control
        if ((move.to >= 'e4' && move.to <= 'e5') || (move.to >= 'd4' && move.to <= 'd5')) {
          score += 2
        }
        return score
      }

      moves.sort((a, b) => evaluateMove(b) - evaluateMove(a))
      const topMoves = moves.slice(0, Math.max(2, Math.floor(moves.length * 0.2)))
      return topMoves[Math.floor(Math.random() * topMoves.length)]
    }

    // Master: Minimax with depth 2
    if (elo <= 2000) {
      const pieceValues = { 'p': 1, 'n': 3, 'b': 3, 'r': 5, 'q': 9, 'k': 0 }
      
      const evaluatePosition = (gameCopy) => {
        const board = gameCopy.board()
        let score = 0
        for (let row = 0; row < 8; row++) {
          for (let col = 0; col < 8; col++) {
            const piece = board[row][col]
            if (piece) {
              const value = pieceValues[piece.type.toLowerCase()] || 0
              score += piece.color === 'w' ? value : -value
            }
          }
        }
        return gameCopy.turn() === 'w' ? score : -score
      }

      const minimax = (gameCopy, depth, isMaximizing) => {
        if (depth === 0 || gameCopy.isGameOver()) {
          return evaluatePosition(gameCopy)
        }

        const moves2 = gameCopy.moves({ verbose: true })
        if (isMaximizing) {
          let maxEval = -Infinity
          for (const move of moves2) {
            const gameClone = new Chess(gameCopy.fen())
            gameClone.move(move)
            const eval = minimax(gameClone, depth - 1, false)
            maxEval = Math.max(maxEval, eval)
          }
          return maxEval
        } else {
          let minEval = Infinity
          for (const move of moves2) {
            const gameClone = new Chess(gameCopy.fen())
            gameClone.move(move)
            const eval = minimax(gameClone, depth - 1, true)
            minEval = Math.min(minEval, eval)
          }
          return minEval
        }
      }

      let bestMove = null
      let bestValue = -Infinity

      for (const move of moves) {
        const gameClone = new Chess(game.fen())
        gameClone.move(move)
        const value = minimax(gameClone, 1, true)
        if (value > bestValue) {
          bestValue = value
          bestMove = move
        }
      }

      return bestMove || moves[0]
    }

    // Grandmaster: Deeper minimax with alpha-beta pruning
    const pieceValues = { 'p': 1, 'n': 3, 'b': 3, 'r': 5, 'q': 9, 'k': 0 }
    
    const evaluatePosition = (gameCopy) => {
      if (gameCopy.isCheckmate()) {
        return gameCopy.turn() === 'w' ? -1000 : 1000
      }
      if (gameCopy.isDraw() || gameCopy.isStalemate()) {
        return 0
      }
      
      const board = gameCopy.board()
      let score = 0
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          const piece = board[row][col]
          if (piece) {
            const value = pieceValues[piece.type.toLowerCase()] || 0
            score += piece.color === 'w' ? value : -value
          }
        }
      }
      return gameCopy.turn() === 'w' ? score : -score
    }

    const minimax = (gameCopy, depth, alpha, beta, isMaximizing) => {
      if (depth === 0 || gameCopy.isGameOver()) {
        return evaluatePosition(gameCopy)
      }

      const moves2 = gameCopy.moves({ verbose: true })
      if (isMaximizing) {
        let maxEval = -Infinity
        for (const move of moves2) {
          const gameClone = new Chess(gameCopy.fen())
          gameClone.move(move)
          const eval = minimax(gameClone, depth - 1, alpha, beta, false)
          maxEval = Math.max(maxEval, eval)
          alpha = Math.max(alpha, eval)
          if (beta <= alpha) break
        }
        return maxEval
      } else {
        let minEval = Infinity
        for (const move of moves2) {
          const gameClone = new Chess(gameCopy.fen())
          gameClone.move(move)
          const eval = minimax(gameClone, depth - 1, alpha, beta, true)
          minEval = Math.min(minEval, eval)
          beta = Math.min(beta, eval)
          if (beta <= alpha) break
        }
        return minEval
      }
    }

    // Sort moves by evaluation for better alpha-beta pruning
    const movesWithEval = moves.map(move => {
      const gameClone = new Chess(game.fen())
      gameClone.move(move)
      const value = minimax(gameClone, 2, -Infinity, Infinity, true)
      return { move, value }
    })
    
    movesWithEval.sort((a, b) => b.value - a.value)
    return movesWithEval[0]?.move || moves[0]
  } catch (e) {
    console.error('Error in makeBotMove:', e)
    // Fallback to random move
    try {
      const moves = game.moves({ verbose: true })
      return moves.length > 0 ? moves[Math.floor(Math.random() * moves.length)] : null
    } catch {
      return null
    }
  }
}

function ChessGame({ theme, toggleTheme }) {
  const navigate = useNavigate()
  const { elo, botId } = useParams()
  const location = useLocation()
  const [chessLoaded, setChessLoaded] = useState(true)
  const [game, setGame] = useState(null)
  const [selectedSquare, setSelectedSquare] = useState(null)
  const [moveHistory, setMoveHistory] = useState([])
  const [gameStatus, setGameStatus] = useState('playing')
  const [playerColor, setPlayerColor] = useState(location.state?.color || 'white')
  const [isBotThinking, setIsBotThinking] = useState(false)
  const boardRef = useRef(null)

  // Calculate values before using them in useEffect
  const eloNum = parseInt(elo) || 200
  const botNum = parseInt(botId) || 1
  const botName = BOT_NAMES[eloNum]?.[botNum - 1] || 'Opponent'
  const eloName = ELO_NAMES[eloNum] || 'Beginner'

  // Initialize chess game
  useEffect(() => {
    try {
      const newGame = new Chess()
      setGame(newGame)
      
      // If player is black, bot moves first
      if (playerColor === 'black' && newGame.turn() === 'w') {
        setTimeout(() => {
          try {
            const botMove = makeBotMove(newGame, eloNum || 200)
            if (botMove) {
              const gameCopy = new Chess(newGame.fen())
              gameCopy.move(botMove)
              setGame(gameCopy)
              setMoveHistory([botMove.san])
            }
          } catch (e) {
            console.error('Error with bot first move:', e)
          }
        }, 500)
      }
    } catch (e) {
      console.error('Error initializing chess:', e)
      setChessLoaded(false)
    }
  }, [playerColor, eloNum])
  
  if (!chessLoaded || !game) {
    return (
      <div className="chess-game">
        <header className="header">
          <div className="header-left">
            <button className="back-btn" onClick={() => navigate('/chess')}>
              ← Back to ELo Selection
            </button>
          </div>
        </header>
        <div className="container">
          <div className="game-message" style={{ textAlign: 'center', padding: '3rem' }}>
            <h2>Loading Chess Game...</h2>
            <p>Please wait while we load the chess library.</p>
            <p>If this message persists, please run: <code>npm install chess.js</code></p>
            <button className="btn" onClick={() => navigate('/home')} style={{ marginTop: '1rem' }}>
              Back to Home
            </button>
          </div>
        </div>
      </div>
    )
  }

  useEffect(() => {
    if (!game || !Chess) return
    
    if (game.isGameOver()) {
      if (game.isCheckmate()) {
        setGameStatus(game.turn() === playerColor[0] ? 'lost' : 'won')
      } else if (game.isDraw()) {
        setGameStatus('draw')
      } else if (game.isStalemate()) {
        setGameStatus('draw')
      }
    } else {
      // Bot's turn
      if (game.turn() !== playerColor[0] && !isBotThinking) {
        setIsBotThinking(true)
        const delay = eloNum >= 2000 ? 1500 : eloNum >= 1200 ? 1000 : 500
        const timer = setTimeout(() => {
          if (!game || !Chess) {
            setIsBotThinking(false)
            return
          }
          const botMove = makeBotMove(game, eloNum)
          if (botMove && game && Chess) {
            try {
              const gameCopy = new Chess(game.fen())
              gameCopy.move(botMove)
              setGame(gameCopy)
              setMoveHistory(prev => [...prev, botMove.san])
            } catch (e) {
              console.error('Error making bot move:', e)
            }
          }
          setIsBotThinking(false)
        }, delay)
        
        return () => clearTimeout(timer)
      }
    }
  }, [game, playerColor, eloNum, isBotThinking, chessLoaded])

  const handleSquareClick = (square) => {
    if (!game || !Chess || game.isGameOver() || game.turn() !== playerColor[0] || isBotThinking) return

    if (selectedSquare) {
      try {
        const move = game.move({
          from: selectedSquare,
          to: square,
          promotion: 'q'
        })
        if (move && Chess) {
          const gameCopy = new Chess(game.fen())
          gameCopy.move(move)
          setGame(gameCopy)
          setMoveHistory(prev => [...prev, move.san])
          setSelectedSquare(null)
        } else {
          setSelectedSquare(square)
        }
      } catch {
        setSelectedSquare(square)
      }
    } else {
      const piece = game.get(square)
      if (piece && piece.color === playerColor[0]) {
        setSelectedSquare(square)
      }
    }
  }

  const getSquareColor = (square) => {
    const [file, rank] = square.split('')
    const col = file.charCodeAt(0) - 97
    const row = 8 - parseInt(rank)
    return (row + col) % 2 === 0 ? 'light' : 'dark'
  }

  const getPieceSymbol = (piece) => {
    if (!piece) return ''
    const symbols = {
      'p': '♟', 'r': '♜', 'n': '♞', 'b': '♝', 'q': '♛', 'k': '♚',
      'P': '♙', 'R': '♖', 'N': '♘', 'B': '♗', 'Q': '♕', 'K': '♔'
    }
    const type = piece.type
    const isWhite = piece.color === 'w'
    if (isWhite) {
      return symbols[type.toUpperCase()] || ''
    } else {
      return symbols[type.toLowerCase()] || ''
    }
  }

  const renderBoard = () => {
    if (!game) return []
    
    const board = []
    const ranks = playerColor === 'white' ? ['8', '7', '6', '5', '4', '3', '2', '1'] : ['1', '2', '3', '4', '5', '6', '7', '8']
    const files = playerColor === 'white' ? ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] : ['h', 'g', 'f', 'e', 'd', 'c', 'b', 'a']

    for (let rank of ranks) {
      for (let file of files) {
        const square = file + rank
        const piece = game.get(square)
        const squareColor = getSquareColor(square)
        const isSelected = selectedSquare === square
        let isLegal = false
        try {
          isLegal = selectedSquare ? game.moves({ square: selectedSquare, verbose: true }).some(m => m.to === square) : false
        } catch (e) {
          // Ignore errors
        }

        board.push(
          <div
            key={square}
            className={`square square-${squareColor} ${isSelected ? 'selected' : ''} ${isLegal ? 'legal' : ''}`}
            onClick={() => handleSquareClick(square)}
          >
            {piece && <span className="piece">{getPieceSymbol(piece)}</span>}
          </div>
        )
      }
    }
    return board
  }

  return (
    <div className="chess-game">
      <header className="header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate(`/chess/bots/${elo}`)}>
            ← Back to Bot Selection
          </button>
        </div>
        <div className="header-actions">
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>
        </div>
      </header>

      <div className="container">
        <div className="game-info">
          <div className="player-info">
            <h3>You ({playerColor === 'white' ? 'White' : 'Black'})</h3>
            <div className="elo-badge">{eloNum} ELo</div>
          </div>
          <div className="game-status">
            {gameStatus === 'playing' && (
              <div className="status-message">
                {isBotThinking ? `🤔 ${botName} is thinking...` : (game && game.turn() === playerColor[0]) ? 'Your turn' : `${botName}'s turn`}
              </div>
            )}
            {gameStatus === 'won' && <div className="status-message win">🎉 Victory! You won!</div>}
            {gameStatus === 'lost' && <div className="status-message lose">😔 Defeat. You lost!</div>}
            {gameStatus === 'draw' && <div className="status-message draw">🤝 Draw!</div>}
          </div>
          <div className="opponent-info">
            <h3>{botName} ({playerColor === 'white' ? 'Black' : 'White'})</h3>
            <div className="elo-badge">{eloNum} ELo</div>
          </div>
        </div>

        <div className="chess-board-container" ref={boardRef}>
          <div className="chess-board">
            {renderBoard()}
          </div>
        </div>

        {moveHistory.length > 0 && (
          <div className="move-history">
            <h4>Move History:</h4>
            <div className="moves-list">
              {moveHistory.map((move, index) => (
                <span key={index} className="move">{index + 1}. {move}</span>
              ))}
            </div>
          </div>
        )}

        {gameStatus !== 'playing' && (
          <div className="game-actions">
            <button className="btn btn-primary" onClick={() => {
              if (!Chess) return
              const newGame = new Chess()
              setGame(newGame)
              setMoveHistory([])
              setGameStatus('playing')
              setSelectedSquare(null)
              if (playerColor === 'black') {
                // Bot moves first if player is black
                setIsBotThinking(true)
                setTimeout(() => {
                  if (!Chess) {
                    setIsBotThinking(false)
                    return
                  }
                  try {
                    const gameCopy = new Chess()
                    const botMove = makeBotMove(gameCopy, eloNum)
                    if (botMove) {
                      gameCopy.move(botMove)
                      setGame(gameCopy)
                      setMoveHistory([botMove.san])
                    }
                  } catch (e) {
                    console.error('Error making bot move:', e)
                  }
                  setIsBotThinking(false)
                }, 500)
              }
            }}>
              Play Again
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/chess')}>
              Back to ELo Selection
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ChessGame

