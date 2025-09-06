import { useMemo } from 'react'
import styles from './BackgroundObjects.module.css'

interface BackgroundObject {
  id: string
  type: 'tree' | 'streetlight'
  baseX: number
  y: number
  size: number
}

interface BackgroundObjectsProps {
  scrollOffset: number
}

const BackgroundObjects = ({ scrollOffset }: BackgroundObjectsProps) => {
  const baseObjects = useMemo(() => {
    const objectList: BackgroundObject[] = []
    
    // Generate a pattern of trees and street lights
    for (let i = 0; i < 50; i++) {
      const spacing = 150
      const baseX = i * spacing
      
      // Trees (background layer)
      if (i % 3 === 0) {
        objectList.push({
          id: `tree-${i}`,
          type: 'tree',
          baseX: baseX + (Math.sin(i) * 30),
          y: 280 - (Math.sin(i * 0.5) * 20 + 10),
          size: 0.8 + (Math.sin(i * 0.7) * 0.2 + 0.2)
        })
      }
      
      // Street lights (foreground layer)
      if (i % 4 === 1) {
        objectList.push({
          id: `streetlight-${i}`,
          type: 'streetlight',
          baseX: baseX + 50,
          y: 310,
          size: 1
        })
      }
    }
    
    return objectList
  }, [])

  const loopWidth = 7500 // Total width of the pattern

  const renderObject = (obj: BackgroundObject, loopIndex: number) => {
    const x = obj.baseX + (loopIndex * loopWidth) - (scrollOffset % loopWidth)
    
    // Only render objects that are visible or slightly off-screen
    if (x < -100 || x > 900) return null
    
    if (obj.type === 'tree') {
      return (
        <div
          key={`${obj.id}-${loopIndex}`}
          className={styles.tree}
          style={{
            transform: `translate(${x}px, ${obj.y}px) scale(${obj.size})`,
          }}
        >
          <div className={styles.treeTrunk}></div>
          <div className={styles.treeLeaves}></div>
        </div>
      )
    }
    
    if (obj.type === 'streetlight') {
      return (
        <div
          key={`${obj.id}-${loopIndex}`}
          className={styles.streetlight}
          style={{
            transform: `translate(${x}px, ${obj.y}px)`,
          }}
        >
          <div className={styles.streetlightPole}></div>
          <div className={styles.streetlightLight}></div>
        </div>
      )
    }
    
    return null
  }

  return (
    <div className={styles.backgroundObjects}>
      {/* Render current loop and next loop to ensure seamless scrolling */}
      {[0, 1].map(loopIndex => 
        baseObjects.map(obj => renderObject(obj, loopIndex))
      ).flat().filter(Boolean)}
    </div>
  )
}

export default BackgroundObjects