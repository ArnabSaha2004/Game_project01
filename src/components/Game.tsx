import { useEffect, useRef, useState } from 'react'
import { useGameEngine } from '../game/useGameEngine'
import './Game.css'

interface GameProps {
  onGameOver: (score: number) => void
}

function Game({ onGameOver }: GameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [score, setScore] = useState(0)
  const { gameState, startGame, pauseGame, resumeGame } = useGameEngine(
    canvasRef,
    (newScore) => {
      setScore(newScore)
    },
    onGameOver
  )

  useEffect(() => {
    startGame()
    return () => {
      // Cleanup on unmount
    }
  }, [startGame])

  const handlePause = () => {
    if (gameState === 'playing') {
      pauseGame()
    } else if (gameState === 'paused') {
      resumeGame()
    }
  }

  return (
    <div className="game-container">
      <div className="game-hud">
        <div className="hud-score">Score: {score}</div>
        <button className="hud-pause" onClick={handlePause}>
          {gameState === 'paused' ? '▶' : '⏸'}
        </button>
      </div>
      <canvas
        ref={canvasRef}
        className="game-canvas"
        width={800}
        height={600}
      />
      {gameState === 'paused' && (
        <div className="pause-overlay">
          <div className="pause-content">
            <h2>PAUSED</h2>
            <p>Press the pause button to resume</p>
          </div>
        </div>
      )}
      <div className="game-controls">
        <button
          className="control-button left"
          onTouchStart={(e) => {
            e.preventDefault()
            window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }))
          }}
          onTouchEnd={(e) => {
            e.preventDefault()
            window.dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowLeft' }))
          }}
        >
          ←
        </button>
        <button
          className="control-button shoot"
          onTouchStart={(e) => {
            e.preventDefault()
            window.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }))
          }}
        >
          🔫
        </button>
        <button
          className="control-button right"
          onTouchStart={(e) => {
            e.preventDefault()
            window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
          }}
          onTouchEnd={(e) => {
            e.preventDefault()
            window.dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowRight' }))
          }}
        >
          →
        </button>
      </div>
    </div>
  )
}

export default Game

