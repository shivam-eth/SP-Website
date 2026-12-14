import { useRef, useState } from 'react'
import { animate } from 'motion/mini'
import { flushSync } from 'react-dom'
import { photos } from '../../data/life'

export default function Life() {
  const [photo, setPhoto] = useState(null)
  const album = useRef()
  const picture = useRef()
  const touch = useRef(null)
  const current = photos[photo]

  function show(index, tile) {
    const source = tile?.getBoundingClientRect()
    flushSync(() => setPhoto(index))
    album.current.showModal()
    if (!source || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Animate the still from its place in the collage into the full-size viewer.
    const target = picture.current.getBoundingClientRect()
    const x = source.left + source.width / 2 - target.left - target.width / 2
    const y = source.top + source.height / 2 - target.top - target.height / 2
    const start = `translate(${x}px,${y}px) scale(${source.height / target.height})`
    animate(picture.current, { transform: [start, 'none'] }, { duration: .38, ease: [.2, .75, .25, 1] })
  }

  function step(by) {
    setPhoto(index => (index + by + photos.length) % photos.length)
  }

  function swipe(event) {
    const start = touch.current
    touch.current = null
    if (!start) return
    const end = event.changedTouches[0]
    const dx = end.clientX - start.clientX
    if (Math.abs(dx) > Math.max(45, 1.5 * Math.abs(end.clientY - start.clientY))) step(dx < 0 ? 1 : -1)
  }

  return (
    <section id="life" aria-labelledby="life-title" tabIndex={-1}>
      <div className="life-stage">
        <div className="life-copy">
          <h2 id="life-title">Outside work</h2>
          <p>I cycle at least 100 km a month, play football on Sundays and read most evenings.
            I’ve finished 10+ marathons and climbed 15+ peaks, mostly in Himachal.
            Long races taught me how to pace myself on long projects.</p>
          <button type="button" className="album-link" onClick={() => show(0)} aria-haspopup="dialog">
            View all {photos.length} photos
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor"
              strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 13 13 3M4 3h9v9" />
            </svg>
          </button>
        </div>
        <div className="prints">
          {photos.map((item, index) => (
            <a key={item.image} href={item.image} className="print" aria-haspopup="dialog"
              onClick={event => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
                event.preventDefault()
                show(index, event.currentTarget)
              }}>
              <span className="sr-only">Open photo {index + 1}. </span>
              <picture>
                <source media="(max-width: 540px)" srcSet={item.thumb.replace('/life/', '/life/small/')} />
                <img src={item.thumb} loading="lazy" decoding="async" alt={item.alt} />
              </picture>
            </a>
          ))}
        </div>
      </div>
      <dialog onClose={() => setPhoto(null)} className="album" ref={album} aria-label="Life outside work"
        onClick={event => { if (event.target === album.current) album.current.close() }}
        onKeyDown={event => {
          if (event.key === 'ArrowRight') step(1)
          if (event.key === 'ArrowLeft') step(-1)
        }}>
        {current && (
          <div className="album-picture" ref={picture} key={photo} style={{ backgroundImage: 'url(' + current.thumb + ')' }}
            onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null }}
            onTouchEnd={swipe}>
            <img src={current.image} alt={current.alt} />
          </div>
        )}
        <div className="album-note" aria-live="polite">
          {photos.map((item, index) => (
            <div key={item.image} hidden={index !== photo}>
              {item.label ? <>
                <strong>{item.label} · {item.stat}</strong>
                <p>{item.body}</p>
                <small>{item.caption}</small>
              </> : <p>{item.alt}</p>}
            </div>
          ))}
        </div>
        <div className="album-controls">
          <button type="button" onClick={() => step(-1)}>Previous</button>
          <span aria-live="polite">{photo + 1} / {photos.length}</span>
          <button type="button" onClick={() => step(1)}>Next</button>
          <button type="button" onClick={() => album.current.close()}>Close</button>
        </div>
      </dialog>
    </section>
  )
}
