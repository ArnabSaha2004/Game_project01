import './GameOver.css'

interface GameOverProps {
  score: number
  highScore: number
  onRestart: () => void
  onMenu: () => void
}

function GameOver({ score, highScore, onRestart, onMenu }: GameOverProps) {
  const isNewRecord = score === highScore && score > 0

  return (
    <div className="gameover">
      <div className="gameover-content">
        <h1 className="gameover-title">GAME OVER</h1>
        <div className="gameover-score">
          <div className="score-item">
            <span className="score-label">Your Score</span>
            <span className="score-value">{score}</span>
          </div>
          <div className="score-item">
            <span className="score-label">High Score</span>
            <span className="score-value">{highScore}</span>
          </div>
        </div>
        {isNewRecord && (
          <div className="new-record">🎉 NEW RECORD! 🎉</div>
        )}
        <div className="gameover-buttons">
          <button className="gameover-button restart" onClick={onRestart}>
            PLAY AGAIN
          </button>
          <button className="gameover-button menu" onClick={onMenu}>
            MENU
          </button>
        </div>
      </div>
    </div>
  )
}

export default GameOver

