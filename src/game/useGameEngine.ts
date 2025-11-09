import { useEffect, useRef, useState, useCallback } from 'react'
import { GameEngine } from './GameEngine'

export type GameState = 'playing' | 'paused' | 'gameover'

export function useGameEngine(
  canvasRef: React.RefObject<HTMLCanvasElement>,
  onScoreUpdate: (score: number) => void,
  onGameOver: (score: number) => void
) {
  const engineRef = useRef<GameEngine | null>(null)
  const [gameState, setGameState] = useState<GameState>('playing')

  const startGame = useCallback(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Adjust canvas size for mobile
    const maxWidth = window.innerWidth
    const maxHeight = window.innerHeight - 120 // Account for HUD and controls
    const aspectRatio = 800 / 600

    let width = 800
    let height = 600

    if (maxWidth < 800) {
      width = maxWidth
      height = width / aspectRatio
    }

    if (maxHeight < height) {
      height = maxHeight
      width = height * aspectRatio
    }

    canvas.width = width
    canvas.height = height

    engineRef.current = new GameEngine(ctx, width, height, onScoreUpdate, () => {
      setGameState('gameover')
      onGameOver(engineRef.current?.score || 0)
    })

    engineRef.current.start()
    setGameState('playing')
  }, [canvasRef, onScoreUpdate, onGameOver])

  const pauseGame = useCallback(() => {
    if (engineRef.current) {
      engineRef.current.pause()
      setGameState('paused')
    }
  }, [])

  const resumeGame = useCallback(() => {
    if (engineRef.current) {
      engineRef.current.resume()
      setGameState('playing')
    }
  }, [])

  useEffect(() => {
    return () => {
      if (engineRef.current) {
        engineRef.current.stop()
      }
    }
  }, [])

  return {
    gameState,
    startGame,
    pauseGame,
    resumeGame,
  }
}

