import { useCallback, useEffect, useRef, useState } from 'react'

const key = 'portfolio-sound'
export default function Sound() {
  const [on, setOn] = useState(false)
  const sound = useRef()
  const enable = useCallback(async () => {
    sound.current ??= await import('./tick')
    sound.current.startContext()
  }, [])

  useEffect(() => {
    try { setOn(localStorage.getItem(key) === 'on') } catch { /* Storage is optional. */ }
  }, [])

  useEffect(() => {
    if (!on) return
    // A remembered preference still needs a fresh gesture in this document.
    function hover(event) {
      if (event.pointerType !== 'mouse') return
      const link = event.target.closest('a')
      if (link && !link.contains(event.relatedTarget)) sound.current?.tick()
    }
    window.addEventListener('pointerdown', enable, { once: true })
    window.addEventListener('keydown', enable, { once: true })
    window.addEventListener('pointerover', hover)
    return () => {
      window.removeEventListener('pointerdown', enable)
      window.removeEventListener('keydown', enable)
      window.removeEventListener('pointerover', hover)
    }
  }, [on, enable])

  function toggle() {
    const enabled = !on
    try { localStorage.setItem(key, enabled ? 'on' : 'off') } catch { /* Keep the session choice. */ }
    setOn(enabled)
    if (enabled) enable()
  }

  return (
    <button className="sound" type="button" aria-pressed={on} onClick={toggle}>
      <svg viewBox="0 0 22 20" width="22" height="20" aria-hidden="true">
        {[5, 12, 18, 10, 5].map((height, i) => (
          <path key={i} d={`M${3 + i * 4} ${10 - height / 2}v${height}`} />
        ))}
      </svg>
      Sound {on ? 'on' : 'off'}
    </button>
  )
}
