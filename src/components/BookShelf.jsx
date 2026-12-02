import { useState } from 'react'
import styles from '/src/components/BookShelf.module.css'
import { ShelfDecor, StringLights, SHELF_DECOR, TBRList } from '/src/components/ShelfDecor.jsx'

const FALLBACK_COLORS = ['var(--pink)', 'var(--green)', 'var(--cream)']
const BOOKS_PER_SHELF = 4

const spineSize = (i) => ({
  height: 150 + ((i * 37) % 55),
  width: 34 + ((i * 17) % 22),
})

function chunk(list, size) {
  const rows = []
  for (let i = 0; i < list.length; i += size) rows.push(list.slice(i, i + size))
  return rows
}

export default function BookShelf({ books }) {
  const [selectedId, setSelectedId] = useState(null)
  const [tbrOpen, setTbrOpen] = useState(false)
  const selected = books.find((b) => b.uniqueId === selectedId)
  const rows = chunk(books, BOOKS_PER_SHELF)

  const toggle = (id) => {
    setTbrOpen(false)
    setSelectedId((cur) => (cur === id ? null : id))
  }
  const toggleTbr = () => {
    setSelectedId(null)
    setTbrOpen((v) => !v)
  }

  return (
    <div className={styles['wrapper']}>
      <div className={styles['bookcase']}>
        <StringLights />
        {rows.map((row, r) => (
          <div className={styles['shelf']} key={r}>
            <div className={styles['books']}>
              <ShelfDecor items={SHELF_DECOR[r]?.left} onTbr={toggleTbr} tbrOpen={tbrOpen} />
              <div className={styles['spines']}>
              <span className={`${styles['bookend']} ${styles['bookend-left']}`} aria-hidden="true" />
              {row.map((book, c) => {
                const i = r * BOOKS_PER_SHELF + c
                const { height, width } = spineSize(i)
                const isOpen = book.uniqueId === selectedId
                return (
                  <button
                    key={book.uniqueId}
                    type="button"
                    className={`${styles['spine']} ${isOpen ? styles['pulled'] : ''}`}
                    style={{
                      height,
                      width,
                      backgroundColor: book.color || FALLBACK_COLORS[i % FALLBACK_COLORS.length],
                      color: book.textColor || 'var(--ink)',
                    }}
                    onClick={() => toggle(book.uniqueId)}
                    aria-pressed={isOpen}
                    aria-label={`${book.title} by ${book.author}`}
                  >
                    <span className={styles['band']} />
                    <span className={styles['spine-title']}>{book.title}</span>
                    <span className={styles['band']} />
                  </button>
                )
              })}
              <span className={`${styles['bookend']} ${styles['bookend-right']}`} aria-hidden="true" />
              </div>
              <ShelfDecor items={SHELF_DECOR[r]?.right} onTbr={toggleTbr} tbrOpen={tbrOpen} />
            </div>
            <div className={styles['plank']} />
          </div>
        ))}
      </div>

      {selected ? (
        <div className={styles['reader']} key={selected.uniqueId}>
          <div
            className={styles['cover']}
            style={{
              backgroundColor:
                selected.color || FALLBACK_COLORS[books.indexOf(selected) % FALLBACK_COLORS.length],
            }}
          >
            {selected.img ? (
              <img src={selected.img} alt={`${selected.title} cover`} />
            ) : (
              <span className={styles['cover-title']}>{selected.title}</span>
            )}
          </div>
          <div className={styles['reader-info']}>
            <h3>{selected.title}</h3>
            <p className={styles['author']}>by {selected.author}</p>
            {selected.rating ? (
              <p className={styles['stars']} aria-label={`${selected.rating} out of 5 stars`}>
                {'★'.repeat(selected.rating)}
                {'☆'.repeat(5 - selected.rating)}
              </p>
            ) : null}
            <p className={styles['note']}>{selected.desc}</p>
            <button type="button" className={styles['put-back']} onClick={() => setSelectedId(null)}>
              put it back
            </button>
          </div>
        </div>
      ) : null}

      {tbrOpen && <TBRList onClose={() => setTbrOpen(false)} />}
    </div>
  )
}
