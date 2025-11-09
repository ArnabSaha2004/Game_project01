import './Menu.css'

interface MenuProps {
  onStart: () => void
  highScore: number
}

function Menu({ onStart, highScore }: MenuProps) {
  return (
    <div className="menu">
      <div className="menu-content">
        <h1 className="menu-title">SPACE DEFENDER</h1>
        <p className="menu-subtitle">Defend Earth from alien invaders!</p>
        <div className="menu-highscore">
          <span>High Score: {highScore}</span>
        </div>
        <button className="menu-button" onClick={onStart}>
          PLAY
        </button>
        <div className="menu-instructions">
          <p>Use ← → arrow keys or touch to move</p>
          <p>Press SPACE or tap to shoot</p>
        </div>
      </div>
    </div>
  )
}

export default Menu

