import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation, useNavigationType } from 'react-router-dom'
import { Header, Contact } from './components/Chrome'
import { metadata, site } from './data/story'

export default function Layout() {
  const { pathname, hash, state } = useLocation()
  const navigation = useNavigationType()
  const previous = useRef(pathname)

  useEffect(() => {
    if (previous.current !== pathname) {
      const { title, description } = metadata(pathname)
      document.title = title
      document.querySelector('[rel="canonical"]').href = site + pathname
      document.querySelector('meta[property="og:url"]').content = site + pathname
      for (const tag of document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]')) tag.content = description
      for (const tag of document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]')) tag.content = title
      previous.current = pathname
      if (!hash && navigation !== 'POP') document.getElementById('main')?.focus({ preventScroll: true })
    }
    if (hash) document.getElementById(hash.slice(1))?.focus({ preventScroll: true })
  }, [pathname, hash, navigation])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="wrap"
        data-smooth={navigation !== 'POP' && state?.sectionLink || undefined}>
        <Outlet />
      </main>
      <Contact />
      <ScrollRestoration />
    </>
  )
}
