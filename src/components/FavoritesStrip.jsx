import { Link } from 'react-router-dom'
import styles from '/src/components/FavoritesStrip.module.css'
import { musiclist, booklist, screenlist } from '/src/data/favorites.js'

const FEATURED_BOOKS = [4, 1, 7] // anxious people, evelyn hugo, educated

export default function FavoritesStrip({ compact = false }) {
    return (
        <div className={`${styles['wrapper']} ${compact ? styles['compact'] : ''}`}>
            <h2 className={styles['heading']}>a few of my favorite things--</h2>

            <div className={styles['strip']}>
                <Link to="/favorites#music" className={styles['group']} aria-label="see my favorite music">
                    <div className={styles['albums']}>
                        {musiclist.slice(0, 4).map((song) => (
                            <img key={song.uniqueId} src={song.img} alt="" className={styles['album']} />
                        ))}
                    </div>
                    <span className={styles['label']}>music ♪</span>
                </Link>

                <Link to="/favorites#books" className={styles['group']} aria-label="see my favorite books">
                    <div className={styles['posters']}>
                        {FEATURED_BOOKS.map((id) => booklist.find((b) => b.uniqueId === id))
                            .filter(Boolean)
                            .map((book) => (
                                <img key={book.uniqueId} src={book.img} alt="" className={styles['poster']} />
                            ))}
                    </div>
                    <span className={styles['label']}>books</span>
                </Link>

                <Link to="/favorites#screen" className={styles['group']} aria-label="see my favorite tv and movies">
                    <div className={styles['posters']}>
                        {screenlist.slice(0, 3).map((item) => (
                            <img key={item.uniqueId} src={item.img} alt="" className={styles['poster']} />
                        ))}
                    </div>
                    <span className={styles['label']}>tv &amp; movies</span>
                </Link>
            </div>

            <Link to="/favorites" className={styles['see-all']}>see all →</Link>
        </div>
    )
}
