import styles from '/src/components/ShelfDecor.module.css'
import cousin from '/src/assets/arjun.jpg'
import matcha from '/src/assets/matcha.jpg'

export const SHELF_DECOR = [
    { left: [], right: ['frame:cousin'] },
    { left: ['frame:matcha'], right: ['tbr'] },
]

const FRAME_PHOTOS = {
    cousin: { img: cousin, alt: 'me and my cousin' },
    matcha: { img: matcha, alt: 'strawberry matcha' },
}

const TBR_NOTE = 'next up!'
export const TBR_BOOKS = [
    { title: 'Tuesdays with Morrie', author: 'Mitch Albom', link: 'https://www.goodreads.com/book/show/6900.Tuesdays_with_Morrie' },
    { title: 'Ninth House', author: 'Leigh Bardugo', link: 'https://www.goodreads.com/book/show/43263680-ninth-house' },
    { title: 'How to Be Perfect', author: 'Michael Schur', link: 'https://www.goodreads.com/book/show/58484901-how-to-be-perfect' },
    { title: "Giovanni's Room", author: 'James Baldwin', link: 'https://www.goodreads.com/book/show/38462.Giovanni_s_Room' },
    { title: 'How to Rule the World', author: 'Theo Baker', link: 'https://www.goodreads.com/book/show/244970115-how-to-rule-the-world' },
    { title: 'My Friends', author: 'Fredrik Backman', link: 'https://www.goodreads.com/book/show/217163697-my-friends' },
    { title: 'Beloved', author: 'Toni Morrison', link: 'https://www.goodreads.com/book/show/6149.Beloved' },
    { title: 'Kaikeyi', author: 'Vaishnavi Patel', link: 'https://www.goodreads.com/book/show/57127277-kaikeyi' },
    { title: 'The Silent Patient', author: 'Alex Michaelides', link: 'https://www.goodreads.com/book/show/40097951-the-silent-patient' },
].map((b, i) => ({ ...b, uniqueId: i + 1 }))

function Frame({ photo }) {
    const pic = FRAME_PHOTOS[photo]
    if (!pic) return null
    return (
        <div className={styles['frame']}>
            <img src={pic.img} alt={pic.alt} />
        </div>
    )
}

function TBR({ onTbr, tbrOpen }) {
    return (
        <button
            type="button"
            className={`${styles['tbr']} ${tbrOpen ? styles['tbr-open'] : ''}`}
            onClick={onTbr}
            aria-pressed={tbrOpen}
            aria-label="see my to-be-read list"
        >
            <span className={styles['sticky']}>{TBR_NOTE}</span>
            <span className={styles['tbr-books']}>
                <span style={{ backgroundColor: 'var(--yellow)', height: 92 }} />
                <span style={{ backgroundColor: 'var(--green)', height: 104 }} />
            </span>
        </button>
    )
}

export function TBRList({ onClose }) {
    return (
        <div className={styles['tbr-list']}>
            <h3>to-be-read</h3>
            <ol>
                {TBR_BOOKS.map((book) => (
                    <li key={book.uniqueId}>
                        <a className={styles['tbr-title']} href={book.link} target="_blank" rel="noopener noreferrer">{book.title}</a>
                        <span className={styles['tbr-author']}> by {book.author}</span>
                    </li>
                ))}
            </ol>
            <button type="button" className={styles['tbr-close']} onClick={onClose}>close</button>
        </div>
    )
}

const PIECES = { frame: Frame, tbr: TBR }

export function ShelfDecor({ items = [], onTbr, tbrOpen }) {
    if (!items.length) return null
    return (
        <div className={styles['decor-group']}>
            {items.map((item, i) => {
                const [name, photo] = item.split(':')
                const Piece = PIECES[name]
                return Piece ? <Piece key={`${item}-${i}`} photo={photo} onTbr={onTbr} tbrOpen={tbrOpen} /> : null
            })}
        </div>
    )
}

const BULB_COLORS = ['var(--pink)', 'var(--yellow)', 'var(--green)']
const SEGMENTS = 3
const BULBS_PER_SEGMENT = 4
const SAG = 18

export function StringLights() {
    const bulbs = []
    for (let s = 0; s < SEGMENTS; s++) {
        for (let b = 0; b < BULBS_PER_SEGMENT; b++) {
            const t = (b + 0.5) / BULBS_PER_SEGMENT
            bulbs.push({
                left: ((s + t) / SEGMENTS) * 100,
                top: 2 + 4 * SAG * t * (1 - t) * 0.5,
            })
        }
    }
    const w = 300
    const seg = w / SEGMENTS
    let d = `M 0 2`
    for (let s = 0; s < SEGMENTS; s++) {
        d += ` Q ${seg * s + seg / 2} ${2 + SAG} ${seg * (s + 1)} 2`
    }

    return (
        <div className={styles['lights']} aria-hidden="true">
            <svg viewBox={`0 0 ${w} 40`} preserveAspectRatio="none" className={styles['wire']}>
                <path d={d} fill="none" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            {bulbs.map((b, i) => (
                <span
                    key={i}
                    className={styles['bulb']}
                    style={{
                        left: `${b.left}%`,
                        top: `${b.top}px`,
                        backgroundColor: BULB_COLORS[i % BULB_COLORS.length],
                        animationDelay: `${(i % 4) * 0.6}s`,
                    }}
                />
            ))}
        </div>
    )
}
