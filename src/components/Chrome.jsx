import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { contact } from '../data/story'
import Sound from './Sound'
import SocialLinks from './SocialLinks'

const Terminal = lazy(() => import('./Terminal'))
const links = [['Work', '/#work'], ['Life', '/#life'], ['Résumé', '/resume'], ['Contact', '#contact']]

export function Header() {
  const { pathname, hash } = useLocation()
  const home = pathname === '/'
  const [section, setSection] = useState(pathname === '/resume' ? 'resume' : 'work')
  const [compact, setCompact] = useState(false)
  const [terminal, setTerminal] = useState(false)
  const [shortcutEnabled, setShortcutEnabled] = useState(true)
  const identity = home || pathname === '/resume'
  const trigger = useRef(null)

  useEffect(() => {
    try { setShortcutEnabled(localStorage.getItem('terminal-shortcut') !== 'off') } catch { /* Use the session preference. */ }
  }, [])

  function toggleShortcut() {
    try { localStorage.setItem('terminal-shortcut', shortcutEnabled ? 'off' : 'on') } catch { /* Storage is optional. */ }
    setShortcutEnabled(previous => !previous)
  }

  useEffect(() => {
    if (!shortcutEnabled) return
    function shortcut(event) {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || event.repeat
        || event.isComposing || event.defaultPrevented || event.target.isContentEditable
        || event.target.closest('input, textarea, select') || document.querySelector('dialog[open]')) return
      event.preventDefault()
      trigger.current.focus({ preventScroll: true })
      setTerminal(true)
    }
    document.addEventListener('keydown', shortcut)
    return () => document.removeEventListener('keydown', shortcut)
  }, [shortcutEnabled])

  useEffect(() => {
    const life = document.getElementById('life')
    const footer = document.getElementById('contact')
    const update = () => {
      setCompact(window.scrollY > 32)
      if (footer.getBoundingClientRect().bottom <= window.innerHeight + 2 && !(life && hash === '#life' && life.getBoundingClientRect().top > 60)) setSection('contact')
      else if (life && life.getBoundingClientRect().top < window.innerHeight * 0.48) setSection('life')
      else setSection(pathname === '/resume' ? 'resume' : 'work')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname, hash])

  return (
    <>
      <header className={compact ? 'compact' : ''}>
        <div className="wrap bar">
          <Link to="/" viewTransition className={'name' + (identity ? ' large' : '')}>
            {identity ? (
              <>
                <h1>Shivam Pandiya{!home && <span className="sr-only"> résumé</span>}</h1>
                <span className="title">Product Manager</span>
              </>
            ) : 'Shivam Pandiya'}
          </Link>
          <nav aria-label="Main">
            {links.map(([label, to]) => (
              <Link key={to} to={to} viewTransition={!to.startsWith('#') && to.split('#')[0] !== pathname}
                state={{ sectionLink: to.startsWith('#') || (home && to.includes('#')) }}
                aria-current={to.endsWith(section) ? 'location' : undefined}>
                <span>{label}</span>
              </Link>
            ))}
          </nav>
          <div className="utilities">
            <Sound />
            <button className="terminal-trigger" type="button" aria-label="Open terminal" aria-haspopup="dialog"
              aria-keyshortcuts={shortcutEnabled ? '/' : undefined} ref={trigger}
              title={shortcutEnabled ? 'Open terminal (/)' : 'Open terminal'} onClick={() => setTerminal(true)}>
              <svg viewBox="0 0 28 24" width="28" height="24" aria-hidden="true">
                <rect x="1" y="1" width="26" height="22" rx="5" fill="currentColor" />
                <path d="m7 8 4 4-4 4" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M14 16h6" stroke="#ffe170" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      {terminal && <Suspense fallback={null}><Terminal shortcutEnabled={shortcutEnabled} toggleShortcut={toggleShortcut} onClose={() => setTerminal(false)} /></Suspense>}
    </>
  )
}

function CopyEmail() {
  const [feedback, setFeedback] = useState('')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setFeedback('Copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(document.getElementById('email'))
      window.getSelection().removeAllRanges()
      window.getSelection().addRange(range)
      setFeedback('Email selected')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setFeedback(''), 2000)
  }
  return <button type="button" className="text-link copy" onClick={copy} aria-live="polite">{feedback || 'Copy email'}</button>
}

export function Contact() {
  return (
    <footer id="contact" className="wrap" tabIndex={-1} aria-labelledby="contact-title">
      <h2 id="contact-title">Get in touch</h2>
      <p>I’m open to Product Manager roles. I can start with 30 days’ notice.</p>
      <div className="contact-row">
        <div className="links">
          <a href={'mailto:' + contact.email} id="email">{contact.email}</a>
          <CopyEmail />
        </div>
        <div className="links social">
          <SocialLinks />
          <Link to="#root" state={{ sectionLink: true }}>Back to top</Link>
        </div>
      </div>
    </footer>
  )
}
