import { useCallback, useEffect, useRef, useState } from 'react'

const key = 'portfolio-sound'
export default function Sound() {
  const [on, setOn] = useState(true)
  const sound = useRef()
  const enable = useCallback(async () => {
    sound.current ??= await import('./tick')
    sound.current.startContext()
  }, [])

  useEffect(() => {
    try { setOn(localStorage.getItem(key) !== 'off') } catch { /* Storage is optional. */ }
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
    <button className="sound" type="button" aria-label="Sound" aria-pressed={on}
      title={on ? 'Mute sound' : 'Enable sound'} onClick={toggle}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none"
        stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M2 8.5h4L12 4v16l-6-4.5H2Z" />
        {on ? <path d="M16 8.5a5 5 0 0 1 0 7M19 5.5a9 9 0 0 1 0 13" />
          : <path d="m16 9 6 6m0-6-6 6" />}
      </svg>
    </button>
  )
}
