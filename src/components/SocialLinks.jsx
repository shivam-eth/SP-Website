import { contact } from '../data/story'

export default function SocialLinks() {
  return (
    <>
      <a href={contact.linkedin}>LinkedIn</a>
      <a href={contact.github}>GitHub</a>
      <a href={contact.x} aria-label="X profile">X</a>
      <a className="telegram" href={contact.telegram} title="@DefiTanjiro">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <circle cx="12" cy="12" r="12" fill="currentColor" />
          <path fill="white" d="M5 11.6 18 6.5c.8-.3 1.3.1 1.1 1l-2.2 10.3c-.2.8-.7 1-1.4.5l-5-3.7c-.5-.4-.5-.7 0-1.2l5.6-5c.2-.2 0-.3-.3-.1L8.5 13c-.5.3-.7.3-1.2.2L5 12.5c-.7-.2-.7-.6 0-.9Z" />
        </svg>
        Telegram
      </a>
    </>
  )
}
