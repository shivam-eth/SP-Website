# Handoff: shivampandiya.com

Read this before editing. Design rationale lives in `docs/REDESIGN.md`.

## State

- Branch `redesign/2026`, open as PR #7 against `main`. **Not merged.**
- `main` and the live site (Vercel, builds from `main`) still run the
  previous design. Merging PR #7 deploys the redesign.
- Stack: Vite 6 + React 19 + react-router 7. Plain CSS, no Tailwind.
  Runtime deps are only `react`, `react-dom`, `react-router-dom`.
- Package manager: pnpm (`pnpm-lock.yaml`). `node_modules` and `dist` are
  gitignored.

## Run it

```bash
cd /Users/user/SP-Website && pnpm install && npx vite --port 5173
```

Then open http://localhost:5173. `npx eslint src/` and `npx vite build`
must both pass before any commit.

Note for Claude Code's preview tool: `preview_start` by name may launch a
different project. Start vite from Bash and open the URL instead.

## Where things live

| What | File |
|---|---|
| All homepage copy (chapters, figures, index table, contact) | `src/data/story.js` |
| Resume content | `src/data/resumeData.js` |
| Design tokens, both themes, every style | `src/styles.css` |
| Hero | `src/components/home/Hero.jsx` |
| The story chapters | `src/components/home/Story.jsx` |
| How I build, index, Life, contact | `src/components/home/Sections.jsx` |
| Header, footer, claim/evidence and decision blocks | `src/components/Chrome.jsx` |
| Theme toggle (circular reveal) | `src/components/ThemeToggle.jsx` |
| The water drop (WebGL2) | `src/components/Droplet.jsx` |
| Resume page | `src/pages/ResumePage.jsx` |
| Metadata, JSON-LD, no-flash theme script, fonts | `index.html` |
| Resume PDF | `src/assets/Shivam_Pandiya_Resume.pdf` (replace in place, keep the name) |

Copy edits almost always mean editing `src/data/story.js` only.

## Rules the owner set (keep them)

Writing:
- No em dashes. No semicolons in copy.
- Active voice, short sentences, first person.
- No "not just X, but Y" or "It's not X. It's Y." constructions.
- Never compare the owner to other people.
- Banned words: delve, embark, realm, game-changer, unlock, revolutionize,
  disruptive, utilize, dive deep, tapestry, illuminate, unveil, pivotal,
  intricate, harness, exciting, groundbreaking, cutting-edge, remarkable,
  landscape, testament, moreover, furthermore, seamless, leverage (verb),
  passionate about, journey (metaphor), robust, holistic.
- Every claim carries its evidence within two sentences.
- Never invent metrics, projects or dates. Every figure on the site comes
  from approved copy.

Process:
- Do not push to GitHub or open PRs unless the owner asks in that request.
- Life section copy ("What keeps me moving.") is kept verbatim by the owner's
  instruction.

## Design system, in brief

- Palette "river stone": light `#EDF0EB` paper / `#14201B` ink / `#0B6B66`
  accent. Dark `#1B2422` / `#E4EBE7` / `#7CCFC4`. All text pairs pass WCAG AA
  (light floor 5.52:1, dark 6.54:1). Re-check if you add a colour.
- Type: Archivo only. Hierarchy comes from width (`font-stretch`): expanded
  for headings, normal for reading, condensed (`.meta`) for metadata.
- Avoided on purpose, do not reintroduce: italic accent on one word,
  ALL-CAPS labels, monospace labels, `A · B · C` meta strings, `→` typed into
  link text, numbered markers on non-sequences, scroll fade-ins on sections.
- Claim/evidence layout: a block in `story.js` is
  `{ parts: [string | { mark }], notes: [{ figure, label } | { plain, label }] }`.
  The `mark` part is the sentence the margin note proves.
  A decision story is `{ call: { title, body: [..], retro? }, notes? }`.

## The drop (`Droplet.jsx`)

- Raw WebGL2, two shader programs, no library.
- Starts on `requestIdleCallback`, always draws one frame on mount, runs full
  rate while moving, 12 fps once settled, degrades on slow devices.
- Lighting presets are in the `LIGHTS` object (one per theme). Feel tuning:
  drag `Math.exp(-2.4 * dt)`, push strength `6.5`, spring `90` / damping `9`.
- `?still` in the URL renders the reduced-motion single frame.
- In dev, `window.__drop` exposes `tick(n)`, `split(x, y)`, `move(x, y)` for
  testing in a tab that gets no animation frames. Stripped from production.
- Do not gate the loop on `document.hidden`. The Claude browser pane reports
  hidden while visible, and browsers already pause frames in background tabs.

## Known open items (owner put these on hold)

- No OG image, so `twitter:card` is `summary`.
- "Updated" and "Last updated" dates come from `new Date()` and advance by
  themselves.
- Resume PDF contents not checked against the new positioning.
- Remote branches `stage`, `backup-main-2026-06-02` and
  `cascade/analyze-...` still exist. The cascade one has commits not on `main`.

## Verified at handoff

Lighthouse: home mobile 96/100/100/100, home desktop 100/100/100/100, resume
mobile 92/100/100/100. No horizontal scroll at 320px. One `h1`, no skipped
heading levels, focus ring on all interactive elements.
