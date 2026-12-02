import styles from '/src/components/ScrapbookSection.module.css'
import PhotoGallery from '/src/components/PhotoGallery.jsx'
import CurrentlyCard from '/src/components/CurrentlyCard.jsx'

export default function ScrapbookSection({ children }) {
    return (
        <div className={styles['wrapper']}>
            <h2 className={styles['heading']}>my happy places--</h2>
            <div className={styles['row']}>
                <PhotoGallery />
                <div className={styles['side']}>
                    <CurrentlyCard />
                    {children}
                </div>
            </div>
        </div>
    )
}
