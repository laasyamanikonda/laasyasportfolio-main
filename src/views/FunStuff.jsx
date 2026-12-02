//files
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import styles from '/src/views/FunStuff.module.css'
import MusicCard from '/src/components/MusicCard.jsx'
import BookShelf from '/src/components/BookShelf.jsx'
import TVSection from '/src/components/TVSection.jsx'
import { musiclist, booklist, screenlist } from '/src/data/favorites.js'

export default function FunStuff() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    const el = document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [hash])

  return (
    <div className={styles['main-container']} id='funstuff'>
      <div id='music'>
        <h1>my favs:</h1>
        <h2>music: play my songs!</h2>
        <div className={styles['project-container']}>
          {musiclist.map((song) => (
            <MusicCard key={song.uniqueId} music={song} />
          ))}
        </div>
      </div>

      <div id='books'>
        <h2>books: pull one off the shelf!</h2>
        <BookShelf books={booklist} />
      </div>

      <div id='screen'>
        <h2>tv &amp; movies: click to learn more!</h2>
        <TVSection items={screenlist} />
      </div>
    </div>
  )
}
