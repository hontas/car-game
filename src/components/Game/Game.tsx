import { useEffect, useRef, useState, useCallback } from 'react'
import Car from '../Car/Car'
import BackgroundObjects from '../BackgroundObjects/BackgroundObjects'
import styles from './Game.module.css'

interface GameState {
  isExtended: number // 0 = normal, 1 = extended wheels, -1 = miniature
  speed: number
  scrollOffset: number
}

const Game = () => {
  const gameRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number>(0)
  const [gameState, setGameState] = useState<GameState>({
    isExtended: 0,
    speed: 3,
    scrollOffset: 0
  })

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    switch (event.code) {
      case 'ArrowUp':
        setGameState(prev => ({ ...prev, isExtended: 1 }))
        break
      case 'ArrowDown':
        setGameState(prev => ({ ...prev, isExtended: -1, speed: 1.5 }))
        break
    }
  }, [])

  const handleKeyUp = useCallback((event: KeyboardEvent) => {
    if (event.code === 'ArrowUp' || event.code === 'ArrowDown') {
      setGameState(prev => ({ ...prev, isExtended: 0, speed: 3 }))
    }
  }, [])

  const gameLoop = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      scrollOffset: prev.scrollOffset + prev.speed
    }))
    
    animationRef.current = requestAnimationFrame(gameLoop)
  }, [])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress)
    window.addEventListener('keyup', handleKeyUp)
    
    animationRef.current = requestAnimationFrame(gameLoop)

    return () => {
      window.removeEventListener('keydown', handleKeyPress)
      window.removeEventListener('keyup', handleKeyUp)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [handleKeyPress, handleKeyUp, gameLoop])

  return (
    <div className={styles.game} ref={gameRef}>
      <div className={styles.world}>
        <BackgroundObjects scrollOffset={gameState.scrollOffset} />
        <Car 
          x={150} 
          y={300} 
          extended={gameState.isExtended}
        />
      </div>
    </div>
  )
}

export default Game