import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { contact, intro, availability } from '../data/story'
import { education, experiences, projects, skills, summary } from '../data/resumeData'
import { pursuits } from '../data/life'
import pdf from '../assets/Shivam_Pandiya_Resume.pdf'
import SocialLinks from './SocialLinks'
import DecisionsGame from './DecisionsGame'
import { firstRound, advance, questions } from './rounds'
import '../terminal.css'

const shortcuts = ['projects', 'experience', 'skills', 'resume', 'contact', 'help']
const commands = [
  ['help', 'Show this guide'],
  ['play', 'Compare three product decisions with mine'],
  ['whoami', 'Read my introduction'],
  ['about', 'See what I work on'],
  ['projects', 'List all my projects'],
  ['projects <name>', 'Read about a project, e.g. projects vuelo'],
  ['experience', 'See my roles and dates'],
  ['skills', 'Explore my skills and tools'],
  ['interests', 'Find out what I do outside work'],
  ['education', 'See my education'],
  ['resume', 'Read or download my résumé'],
  ['contact', 'Get in touch'],
  ['ls', 'List portfolio files'],
  ['cat <file>', 'Read a portfolio file'],
  ['neofetch', 'Show my profile'],
  ['date', 'Check your local date'],
  ['sudo hire-me', 'Start a conversation'],
  ['clear', 'Clear the screen'],
  ['exit', 'Close the terminal'],
]
const files = ['about', 'experience', 'projects', 'skills', 'interests', 'education', 'contact']
const completions = [
  ...commands.map(([name]) => name).filter(name => !name.includes('<')),
  ...projects.map(item => 'projects ' + item.slug),
  ...files.map(name => 'cat ' + name + '.txt'), 'cat resume.pdf',
]

function Prompt() {
  return <span className="prompt" aria-hidden="true">~ $</span>
}

function ResumeLinks() {
  return <div className="terminal-links">
    <Link to="/resume">Read my résumé</Link>
    <a href={pdf} download="Shivam_Pandiya_Product_Manager_Resume.pdf">Download PDF</a>
  </div>
}

// This is a closed set of local portfolio queries. Input never goes to a shell or a server.
function Result({ command, run }) {
  const [name, ...words] = command.toLowerCase().trim().split(/\s+/)
  const arg = words.join(' ')
  const action = (value, label = value) =>
    <button key={value} type="button" onClick={() => run(value)}>{label}</button>

  if (name === 'cat') {
    if (!arg) return <pre>{' /ᐠ - ˕ -マ   zzz\nI was supervising the build.'}</pre>
    if (arg === 'resume.pdf') return <ResumeLinks />
    const file = arg.replace(/\.txt$/, '')
    return files.includes(file) ? <Result command={file} run={run} /> :
      <p>I couldn’t find that file. Try {action('ls')}.</p>
  }
  if (name === 'projects' && arg) {
    const project = projects.find(item => [item.slug, item.name.toLowerCase()].includes(arg))
    if (!project) return <p>I couldn’t find that project. Try {action('projects')}.</p>
    return <>
      <strong>{project.name}</strong> · {project.category}
      <p>{project.summary}</p>
      <Link to={project.body ? '/work/' + project.slug : '/resume#' + project.slug}>View {project.name}</Link>
    </>
  }
  if (name === 'sudo' && arg === 'hire-me') {
    return <><p>No password needed. I can start with 30 days’ notice.</p><a href={'mailto:' + contact.email}>{contact.email}</a></>
  }
  if (arg) return <p>Try {action('help')} for the command list.</p>
  switch (name) {
    case 'whoami':
      return <div className="welcome">
        <strong className="who">Shivam Pandiya</strong>
        <p>{summary}</p>
        <p>Try {action('projects vuelo')} to see how I scoped an AI assistant for doctors.</p>
        <button type="button" className="play-start" onClick={() => run('play')}>
          <span aria-hidden="true">=^.^=</span>
          <span><strong>Would you ship it?</strong><small>Compare three product decisions with mine.</small></span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    case 'about':
      return <><p>{intro}</p><Link to="/#work">Explore my work</Link></>
    case 'help':
      return <dl className="command-guide">{commands.map(([cmd, description]) => (
        <div key={cmd}><dt>{cmd.includes('<') ? cmd : action(cmd)}</dt><dd>{description}</dd></div>
      ))}</dl>
    case 'projects':
      return <div className="project-list">{projects.map(item => action('projects ' + item.slug, item.name))}</div>
    case 'experience':
      return <>{experiences.map(job => <div key={job.company}><strong>{job.company}</strong>
        {job.roles.map(([role, dates]) => <p key={role}>{role} · {dates || job.duration}</p>)}</div>)}
        <Link to="/resume#experience">See experience</Link></>
    case 'skills':
      return <>{skills.map(group => <p key={group.area}><strong>{group.area}</strong> · {group.items.join(', ')}</p>)}
        <Link to="/resume#skills">Explore my skills</Link></>
    case 'interests':
      return <><p>{pursuits.map(item => item.label).join(' · ')}</p><Link to="/#life">Browse my photos</Link></>
    case 'education':
      return education.map(([course, school]) => <p key={course}><strong>{course}</strong><br />{school}</p>)
    case 'contact':
      return <><p>{availability}</p><div className="terminal-links">
        <a href={'mailto:' + contact.email}>{contact.email}</a>
        <SocialLinks />
      </div></>
    case 'resume':
    case 'résumé':
      return <ResumeLinks />
    case 'ls':
      return <div className="terminal-links">{files.map(file => action('cat ' + file + '.txt', file + '.txt'))}{action('cat resume.pdf', 'resume.pdf')}</div>
    case 'neofetch':
      return <div className="profile"><pre aria-hidden="true">{' /\\_/\\\n( o.o )\n > ^ <'}</pre><div>
        <strong>Shivam Pandiya</strong><p>Product Manager</p><p>{summary}</p>
        <p>{contact.email}</p></div></div>
    case 'date':
      return new Date().toLocaleDateString(undefined, { dateStyle: 'full' })
    default:
      return <p>Unknown command. Try {action('help')}.</p>
  }
}

export default function Terminal({ onClose, shortcutEnabled, toggleShortcut }) {
  const dialog = useRef()
  const input = useRef()
  const output = useRef()
  const history = useRef([])
  const index = useRef(0)
  const draft = useRef('')
  const [log, setLog] = useState([{ command: 'whoami', id: 0 }])

  const [prefix, setPrefix] = useState('')
  const current = log.at(-1)?.round
  const pending = current?.choice === null
  const gamePrompt = pending ? 'Choose 1 or 2' : current?.index === questions.length - 1 ? 'Type play to try again' : 'Type next to continue'
  const matches = completions.filter(cmd => cmd.startsWith(prefix) && (prefix.includes(' ') || !cmd.includes(' ')))
  const suggestions = prefix && !matches.includes(prefix) && matches.length ? matches.slice(0, 5) : shortcuts

  function setField(value) {
    input.current.value = value
    setPrefix(value.trimStart().toLowerCase())
  }

  useEffect(() => {
    const node = dialog.current
    node.showModal()
    if (matchMedia('(pointer: fine)').matches) input.current.focus({ preventScroll: true })
    // Follow the visible area when a phone opens its software keyboard.
    const viewport = window.visualViewport
    function fit() {
      if (!viewport || viewport.scale !== 1) return
      node.style.setProperty('--visible-height', viewport.height + 'px')
      node.style.setProperty('--visible-top', viewport.offsetTop + 'px')
      node.classList.toggle('short', viewport.height < 500)
    }
    fit()
    viewport?.addEventListener('resize', fit)
    viewport?.addEventListener('scroll', fit)
    return () => {
      viewport?.removeEventListener('resize', fit)
      viewport?.removeEventListener('scroll', fit)
      node.close()
    }
  }, [])

  useLayoutEffect(() => {
    const container = output.current
    container.scrollTop = container.lastElementChild?.offsetTop || 0
  }, [log])

  function run(value) {
    const command = value.trim()
    if (!command) return
    const key = command.toLowerCase()
    if (key === 'exit') return dialog.current.close()
    history.current.push(command)
    index.current = history.current.length
    draft.current = ''
    const round = current && advance(current, key)
    const verb = key.split(' ')[0]
    if (current && !round && verb !== 'résumé' && !commands.some(([cmd]) => cmd.split(' ')[0] === verb)) {
      setLog(previous => [...previous.slice(0, -1), { ...previous.at(-1), round: { ...current, retry: true } }])
      setField('')
      return
    }
    const entry = { id: index.current, command, round: key === 'play' ? firstRound : undefined }
    setLog(previous => {
      if (key === 'clear') return []
      if (round) return [...previous.slice(0, -1), { ...previous.at(-1), round: { ...round, retry: false } }]
      const entries = current && key === 'play' ? previous.slice(0, -1) : previous
      return [...entries.slice(-29), entry]
    })
    setField('')
    if (matchMedia('(pointer: fine)').matches) input.current.focus({ preventScroll: true })
    else if (round || entry.round) {
      input.current.blur()
      output.current.focus({ preventScroll: true })
    }
  }

  function keyboard(event) {
    if (event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey) return
    const field = input.current
    if (event.key === 'Tab' && !event.shiftKey && prefix) {
      if (matches.length === 1 && matches[0] !== prefix) {
        event.preventDefault()
        setField(matches[0])
      }
    }
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
    event.preventDefault()
    if (index.current === history.current.length) draft.current = field.value
    const delta = event.key === 'ArrowUp' ? -1 : 1
    index.current = Math.max(0, Math.min(index.current + delta, history.current.length))
    setField(history.current[index.current] ?? draft.current)
    field.setSelectionRange(field.value.length, field.value.length)
  }

  return (
    <dialog className="terminal" ref={dialog} onClose={onClose} aria-labelledby="terminal-title"
      onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
      <div className="terminal-body">
        <div className="terminal-title">
          <h2 id="terminal-title"><span aria-hidden="true">&gt;_</span> Terminal</h2>
          <span className="hostname">shivam@portfolio</span>
          <button className="clear" type="button" onClick={() => run('clear')}>Clear</button>
          <button type="button" onClick={() => dialog.current.close()} aria-label="Close terminal">×</button>
        </div>
        <div className="terminal-log" ref={output} role="log" tabIndex={0} aria-label="Terminal output"
          onClick={event => { if (event.target.closest('a')) dialog.current.close() }}>
          {!log.length && <p className="hint">Type help for commands or play for a quick game.</p>}
          {log.map(({ command, id, round }, i) => (
            <div key={id} className="entry" hidden={Boolean(current) && i !== log.length - 1}>
              <div className="query"><Prompt />{command}</div>
              {round?.retry && <p className="hint">{gamePrompt} or type a command like help.</p>}
              {round ? <DecisionsGame round={round} active={i === log.length - 1} run={run} />
                : <Result command={command} run={run} />}
            </div>
          ))}
        </div>
        <div className="quick" aria-label="Suggested commands">
          {suggestions.map(cmd => <button key={cmd} type="button" onClick={() => run(cmd)}>{cmd}</button>)}
          {!suggestions.includes('play') && <button className="play-key" type="button" onClick={() => run('play')}>▶ {current ? 'restart' : 'play'}</button>}
        </div>
        <form onSubmit={event => { event.preventDefault(); run(input.current.value) }}>
          <label><Prompt /><input ref={input} onKeyDown={keyboard} maxLength={100} autoCapitalize="off"
            onChange={event => setPrefix(event.target.value.trimStart().toLowerCase())}
            autoCorrect="off" spellCheck="false" autoComplete="off"
            placeholder={current ? gamePrompt : 'Type a command'}
            aria-label="Terminal command" enterKeyHint="send" /></label>
          <button type="submit" aria-label="Run command">↵</button>
        </form>
        <div className="keys">
          <span><kbd>Tab</kbd> Complete</span>
          <span><kbd>↑ ↓</kbd> History</span>
          <span><kbd>Esc</kbd> Close</span>
          <label><input type="checkbox" checked={shortcutEnabled} onChange={toggleShortcut} /> Use <kbd>/</kbd> to open</label>
        </div>
      </div>
    </dialog>
  )
}
