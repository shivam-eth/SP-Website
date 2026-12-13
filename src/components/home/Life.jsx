import { useRef, useState } from 'react'
import { animate } from 'motion/mini'
import { flushSync } from 'react-dom'
import { pursuits, photos } from '../../data/life'

export default function Life() {
  const [selected, setSelected] = useState(0)
  const [photo, setPhoto] = useState(null)
  const album = useRef()
  const strip = useRef()
  const current = photos[photo]

  function show(index) {
    setPhoto(index)
    album.current.showModal()
  }

  function select(index) {
    if (index === selected) return show(index)
    const tiles = [...strip.current.children]
    const before = tiles.map(el => el.getBoundingClientRect())
    flushSync(() => setSelected(index))
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    tiles[index].scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: reduced ? 'instant' : 'smooth' })
    if (reduced || strip.current.scrollWidth > strip.current.clientWidth) return
    // Measure the new slots first, then animate from the previous geometry.
    const after = tiles.map(el => el.getBoundingClientRect())
    tiles.forEach((el, i) => {
      const dx = before[i].left - after[i].left
      const scale = before[i].width / after[i].width
      animate(el, { transform: [`translateX(${dx}px) scale(${scale})`, 'none'] },
        { duration: 0.44, ease: [0.2, 0.75, 0.25, 1] })
    })
  }

  function step(by) {
    setPhoto(index => (index + by + photos.length) % photos.length)
  }

  return (
    <section id="life" aria-labelledby="life-title" tabIndex={-1}>
      <h2 id="life-title">What keeps me moving.</h2>
      <p className="life-intro">
        The parts of the week that don’t sit on a Linear board. They shape how I think about
        pacing, coordination, and what’s actually worth pushing through. Long rides, long trails,
        long runs.
      </p>
      <div className="pursuits" ref={strip}>
        {pursuits.map((item, index) => (
          <button key={item.label} type="button" aria-pressed={selected === index}
            aria-label={item.label + (selected === index ? ', open photos' : '')} onClick={() => select(index)}>
            <img src={item.thumb} width={item.width} height={item.height}
              loading="lazy" decoding="async" alt={item.alt} />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {pursuits.map((item, i) => (
          <div key={item.label} hidden={i !== selected} className="caption">
            <p>{item.body}</p>
            <span>{item.stat}</span>
            <small>{item.caption}</small>
          </div>
        ))}
      </div>
      <button className="text-link album-link" onClick={() => show(selected)}>View all {photos.length} photos</button>
      <dialog onClose={() => setPhoto(null)} className="album" ref={album} aria-label="Life outside work"
        onClick={event => { if (event.target === album.current) album.current.close() }}
        onKeyDown={event => {
          if (event.key === 'ArrowRight') step(1)
          if (event.key === 'ArrowLeft') step(-1)
        }}>
        {current && <img key={photo} src={current.image} alt={current.alt} />}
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
