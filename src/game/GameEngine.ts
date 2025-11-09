export class GameEngine {
  private ctx: CanvasRenderingContext2D
  private width: number
  private height: number
  private animationFrameId: number | null = null
  private isPaused = false
  private isRunning = false

  // Game objects
  private player: Player
  private bullets: Bullet[] = []
  private enemies: Enemy[] = []
  private particles: Particle[] = []

  // Game state
  public score = 0
  private enemySpawnTimer = 0
  private enemySpawnInterval = 60 // frames
  private keys: Set<string> = new Set()

  // Callbacks
  private onScoreUpdate: (score: number) => void
  private onGameOver: () => void

  constructor(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    onScoreUpdate: (score: number) => void,
    onGameOver: () => void
  ) {
    this.ctx = ctx
    this.width = width
    this.height = height
    this.onScoreUpdate = onScoreUpdate
    this.onGameOver = onGameOver

    this.player = new Player(width / 2, height - 50, width)

    this.setupEventListeners()
  }

  private setupEventListeners() {
    window.addEventListener('keydown', (e) => {
      this.keys.add(e.key)
      if (e.key === ' ') {
        e.preventDefault()
        this.shoot()
      }
    })

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.key)
    })
  }

  private shoot() {
    if (this.isPaused || !this.isRunning) return
    this.bullets.push(
      new Bullet(this.player.x, this.player.y - 20, -5)
    )
  }

  public start() {
    this.isRunning = true
    this.isPaused = false
    this.score = 0
    this.bullets = []
    this.enemies = []
    this.particles = []
    this.enemySpawnTimer = 0
    this.player = new Player(this.width / 2, this.height - 50, this.width)
    this.gameLoop()
  }

  public pause() {
    this.isPaused = true
  }

  public resume() {
    this.isPaused = false
    if (this.isRunning) {
      this.gameLoop()
    }
  }

  public stop() {
    this.isRunning = false
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId)
    }
  }

  private gameLoop = () => {
    if (!this.isRunning) return

    if (!this.isPaused) {
      this.update()
    }
    this.render()

    this.animationFrameId = requestAnimationFrame(this.gameLoop)
  }

  private update() {
    // Update player
    if (this.keys.has('ArrowLeft')) {
      this.player.moveLeft()
    }
    if (this.keys.has('ArrowRight')) {
      this.player.moveRight()
    }

    // Spawn enemies
    this.enemySpawnTimer++
    if (this.enemySpawnTimer >= this.enemySpawnInterval) {
      this.enemySpawnTimer = 0
      const x = Math.random() * (this.width - 40) + 20
      this.enemies.push(new Enemy(x, -30, this.width))
    }

    // Update bullets
    this.bullets = this.bullets.filter((bullet) => {
      bullet.update()
      return bullet.y > -10 && bullet.y < this.height + 10
    })

    // Update enemies
    this.enemies = this.enemies.filter((enemy) => {
      enemy.update()
      
      // Check collision with player
      if (
        enemy.x < this.player.x + 30 &&
        enemy.x + 30 > this.player.x &&
        enemy.y < this.player.y + 30 &&
        enemy.y + 30 > this.player.y
      ) {
        this.gameOver()
        return false
      }

      // Check collision with bullets
      for (let i = this.bullets.length - 1; i >= 0; i--) {
        const bullet = this.bullets[i]
        if (
          bullet.x < enemy.x + 30 &&
          bullet.x + 5 > enemy.x &&
          bullet.y < enemy.y + 30 &&
          bullet.y + 5 > enemy.y
        ) {
          // Hit!
          this.bullets.splice(i, 1)
          this.score += 10
          this.onScoreUpdate(this.score)
          
          // Create explosion particles
          for (let j = 0; j < 8; j++) {
            this.particles.push(
              new Particle(enemy.x + 15, enemy.y + 15)
            )
          }
          
          return false
        }
      }

      return enemy.y < this.height + 50
    })

    // Update particles
    this.particles = this.particles.filter((particle) => {
      particle.update()
      return particle.life > 0
    })

    // Increase difficulty
    if (this.score > 0 && this.score % 100 === 0) {
      this.enemySpawnInterval = Math.max(30, this.enemySpawnInterval - 5)
    }
  }

  private render() {
    // Clear canvas
    this.ctx.fillStyle = '#000011'
    this.ctx.fillRect(0, 0, this.width, this.height)

    // Draw stars background
    this.drawStars()

    // Draw player
    this.player.draw(this.ctx)

    // Draw bullets
    this.bullets.forEach((bullet) => bullet.draw(this.ctx))

    // Draw enemies
    this.enemies.forEach((enemy) => enemy.draw(this.ctx))

    // Draw particles
    this.particles.forEach((particle) => particle.draw(this.ctx))
  }

  private drawStars() {
    this.ctx.fillStyle = '#ffffff'
    for (let i = 0; i < 50; i++) {
      const x = (i * 37) % this.width
      const y = (i * 53 + Date.now() * 0.01) % this.height
      this.ctx.fillRect(x, y, 2, 2)
    }
  }

  private gameOver() {
    this.isRunning = false
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId)
    }
    this.onGameOver()
  }
}

class Player {
  public x: number
  public y: number
  private width: number
  private speed = 5

  constructor(x: number, y: number, canvasWidth: number) {
    this.x = x
    this.y = y
    this.width = canvasWidth
  }

  moveLeft() {
    this.x = Math.max(15, this.x - this.speed)
  }

  moveRight() {
    this.x = Math.min(this.width - 15, this.x + this.speed)
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = '#4a9eff'
    ctx.beginPath()
    ctx.moveTo(this.x, this.y)
    ctx.lineTo(this.x - 15, this.y + 30)
    ctx.lineTo(this.x + 15, this.y + 30)
    ctx.closePath()
    ctx.fill()

    // Engine glow
    ctx.fillStyle = '#ff6b6b'
    ctx.fillRect(this.x - 3, this.y + 25, 6, 5)
  }
}

class Bullet {
  public x: number
  public y: number
  private speed: number

  constructor(x: number, y: number, speed: number) {
    this.x = x
    this.y = y
    this.speed = speed
  }

  update() {
    this.y += this.speed
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = '#ffff00'
    ctx.fillRect(this.x - 2, this.y - 5, 4, 10)
  }
}

class Enemy {
  public x: number
  public y: number
  private speed: number
  private width: number

  constructor(x: number, y: number, canvasWidth: number) {
    this.x = x
    this.y = y
    this.speed = 2 + Math.random() * 2
    this.width = canvasWidth
  }

  update() {
    this.y += this.speed
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = '#ff4444'
    ctx.beginPath()
    ctx.moveTo(this.x + 15, this.y)
    ctx.lineTo(this.x, this.y + 30)
    ctx.lineTo(this.x + 30, this.y + 30)
    ctx.closePath()
    ctx.fill()

    // Eyes
    ctx.fillStyle = '#ffff00'
    ctx.fillRect(this.x + 5, this.y + 10, 5, 5)
    ctx.fillRect(this.x + 20, this.y + 10, 5, 5)
  }
}

class Particle {
  public x: number
  public y: number
  private vx: number
  private vy: number
  public life: number
  private maxLife: number

  constructor(x: number, y: number) {
    this.x = x
    this.y = y
    this.vx = (Math.random() - 0.5) * 4
    this.vy = (Math.random() - 0.5) * 4
    this.maxLife = 30
    this.life = this.maxLife
  }

  update() {
    this.x += this.vx
    this.y += this.vy
    this.life--
  }

  draw(ctx: CanvasRenderingContext2D) {
    const alpha = this.life / this.maxLife
    ctx.fillStyle = `rgba(255, ${255 * alpha}, 0, ${alpha})`
    ctx.fillRect(this.x - 2, this.y - 2, 4, 4)
  }
}

