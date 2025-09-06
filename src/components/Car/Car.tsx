import styles from './Car.module.css'

interface CarProps {
  x: number
  y: number
  extended: number // 0 = normal, 1 = extended wheels, -1 = miniature
}

const Car = ({ x, y, extended }: CarProps) => {
  const getCarClassName = () => {
    let className = styles.car
    if (extended === 1) className += ` ${styles.extended}`
    if (extended === -1) className += ` ${styles.miniature}`
    return className
  }

  const getCarTransform = () => {
    let transform = `translate(${x}px, ${y}px)`
    if (extended === -1) {
      transform += ` scale(0.5)`
    }
    return transform
  }

  return (
    <div 
      className={getCarClassName()}
      style={{ 
        transform: getCarTransform(),
        transformOrigin: extended === -1 ? 'center bottom' : 'center center'
      }}
    >
      <div className={styles.body}></div>
      <div className={styles.struts}>
        <div className={styles.strutFront}></div>
        <div className={styles.strutRear}></div>
      </div>
      <div className={styles.wheels}>
        <div className={styles.wheelFront}></div>
        <div className={styles.wheelRear}></div>
      </div>
    </div>
  )
}

export default Car