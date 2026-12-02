import styles from '/src/views/ComingSoon.module.css'

export default function Projects() {
  return (
    <div className={styles['page']}>
      <div className={styles['hanger']}>
        <span className={styles['nail']} />
        <div className={styles['sign']}>
          <span className={styles['stripes']} />
          <h1>under construction</h1>
          <p>coming soon, sorry!</p>
          <span className={styles['stripes']} />
        </div>
      </div>
      <p className={styles['note']}>
        for now, visit my{' '}
        <a href="https://github.com/laasyamanikonda" target="_blank" rel="noopener noreferrer">github</a>
        {' '}to see some of my previous projects!
      </p>
    </div>
  )
}
