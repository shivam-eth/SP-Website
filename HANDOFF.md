# Handoff for shivampandiya.com

Updated 14 December 2026. The approved design and reference study live in [the portfolio spec](docs/superpowers/specs/2026-12-14-product-portfolio.md). Read it after this file. [The 2026 audit](docs/REDESIGN.md) documents the previous branch.

## State

- I built this on local branch `redesign/v3` from `redesign/2026` at `4144298f`. I left the remote, deployment, earlier PR and `main` alone.
- Use Node 22.16 and pnpm 10.4.1. I removed a stale npm lockfile for a different dependency tree. The current lockfile is `pnpm-lock.yaml`.
- Vite 6 builds six static pages using React 19 and React Router 7. JavaScript hydrates the HTML. Visitors can read the pages, follow links, use text disclosures and download the résumé before hydration.
- I used the white theme throughout. The ink, secondary text and links have contrast ratios of 17.17 to 1, 7.71 to 1 and 8.73 to 1 on white. Fontsource supplies one locally bundled Instrument Sans variable font.

## Local commands

Run these from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm exec vite --host 127.0.0.1 --port 5173
```

Run the following in another terminal before committing. Preview the production output on the loopback address.

```sh
npx eslint src/
pnpm lint
npx vite build
node scripts/check-pages.mjs
pnpm preview --host 127.0.0.1 --port 4173 --strictPort
```

Open [Home](http://127.0.0.1:4173/) and [Résumé](http://127.0.0.1:4173/resume). Vercel clean URLs serve the generated HTML. On other hosts map extensionless paths to their matching HTML files. The build creates the sitemap from the route list. It uses `https://shivampandiya.com` as the canonical origin. Only `dist` contains the public build. The renderer in `dist-ssr` runs at build time.

## File map

| Subject | File |
|---|---|
| Intro, contact, work cases, decisions, canonical and metadata | `src/data/story.js` |
| Work history, résumé projects, education, skills and certifications | `src/data/resumeData.js` |
| Activities, captions and original photo imports | `src/data/life.js` |
| Home, project and résumé layouts | `src/pages` |
| Navigation, contact and copy action | `src/components/Chrome.jsx` |
| Social profiles, including Telegram @DefiTanjiro in the footer and terminal | `src/components/SocialLinks.jsx`, `src/data/story.js` |
| Two-tone S favicon, Windows fallback and home screen icon | `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png` |
| Tape navigation, original SVG cat and motion | `src/interactions.css`, `src/components/PixelCat.jsx`, `public/tape-cursor.svg` |
| Interactive terminal | `src/components/Terminal.jsx`, `src/terminal.css` |
| Seven original concept illustrations | `public/artwork`, [prompt set](docs/PROJECT-ARTWORK.md) |
| Opt-in sound and lazy synthesis | `src/components/Sound.jsx`, `src/components/tick.js` |
| Product previews and gallery | `src/components/Preview.jsx`, `src/components/home/Life.jsx` |
| Responsive layout, colour, view timelines and reduced motion | `src/styles.css` |
| Routes, metadata and HTML generation | `src/routes.js`, `src/App.jsx`, `src/entry-server.jsx`, `vite.config.js` |
| Product screenshots, photo thumbnails and social preview | `public/work-images`, `public/life`, `public/portfolio.png` |
| Downloadable two-page PDF | `src/assets/Shivam_Pandiya_Resume.pdf` |

Replace the source PDF in place. The browser saves it as `Shivam_Pandiya_Product_Manager_Resume.pdf`. Check it against the web résumé after copy edits. The PDF includes the phone number from the previous PDF. The page lists email and profile links. The social share image is a 1200 by 630 capture of the opening section. Refresh it when the first screen changes.

## Interaction decisions

- The four coloured navigation labels have fixed hit areas. They stay visible on a second row on phones. The pixel cat sits on the edge of Selected work. It reacts to hover, focus, click or tap. Reduced motion switches to a still expression.
- Both header icons use 24px frames and the same stroke. Choose the labelled Terminal control at the far right or press / for local portfolio commands. Try help, projects vuelo, skills, ls, cat, resume or neofetch. Tab completes a unique prefix. Arrow keys recall commands and Escape closes the dialog. Visitors can turn off the slash shortcut in the terminal. The terminal never sends queries to a shell, an API or storage. Only the shortcut preference persists.
- The résumé pairs each role with its dates. Skills link to examples via project slugs. Five public previews use public/work-images. The seven illustrations use public/artwork. Each one has 480px and 880px versions and an alt description identifying it as an illustration.

- React Router uses browser view transitions to carry a project thumbnail into its case and to move between Home and Résumé. Native CSS scroll timelines adjust the work previews and move the Life photos into position. Browsers without those features get static artwork and ordinary links.
- All eleven photos surround a central heading on desktop. The layout switches to two shorter arcs when the section is narrower than 680px. Keep the order in `src/data/life.js` aligned with the positions and crops in `src/life.css`. The 192px previews in `public/life/small` serve phones up to 540px wide.
- Click a photo to open its original. Motion Mini expands the selected photo from its thumbnail. The viewer keeps the five activity notes. Swipe or use arrow keys to move through the album. Escape restores focus. Without JavaScript each photo links directly to its original.
- Reduced motion turns off scroll effects, animated layout changes and route animations. Nothing intercepts wheel, touch or keyboard scrolling.
- Sound starts off. The speaker icon switches between a cross and sound waves. The control saves the preference locally. After a gesture the browser can load a tiny Web Audio module that makes a 60ms link hover sound. No third-party audio or tracking request runs.
- CSS and browser APIs cover scrolling and page animation. I left out GSAP, Three.js and Lottie. The approved layout has no 3D wheel, WebGL drop or animated illustration.

## Editorial record

- Use Product Manager for the public title, metadata and structured data. Show Product Owner at Antier from June 2021 to 2024 and Senior Product Owner from 2024 onward. Instanodes begins in 2024. AgenticRPC is in development with no year.
- Revenue exceeded $250K in one quarter across all Instanodes modules and tiers. Do not report it as recurring or assign it to two premium services.
- Keep the 5ireChain launch activity qualifiers. Count research across 350+ deliverables. Use “worked alongside” for 12 product managers and owners and 80+ engineers. Keep the UAE Government entity anonymous.
- Include the confirmed voice prototype, clinical fine-tuning, exchange and payment work, engineering, delivery and early career figures. Keep the MBA in progress. Keep the personal-life wording verbatim and retain all original images.
- Leave out the unconfirmed analytics purchase and any explanation of why the Blockmaze engagement grew. The two-week consultation, $120K and $500K amounts stand on their own.
- Only use approved facts. Ask about contradictions. Keep the availability line free of locations. Keep the opening readable without brand knowledge. Use short, first-person, active sentences. Give evidence within two sentences of each claim. Avoid em dashes, semicolons, artificial contrasts and comparisons to others.
- Banned terms include delve, embark, realm, game-changer, unlock, revolutionize, disruptive, utilize, dive deep, tapestry, illuminate, unveil, pivotal, intricate, harness, exciting, groundbreaking, cutting-edge, remarkable, landscape, testament, moreover, furthermore, seamless, leverage as a verb, passionate about, journey as a metaphor, robust and holistic.
- Keep the opening left aligned. Avoid badges, decorative graphics, recurring three-card layouts, all-caps section labels and blanket scroll reveals. Do not add unverified client logos, metrics or testimonials.
- Keep commits local. Only push, open a PR or merge if the owner asks in that message.

## Verification on 14 December 2026

I ran Lighthouse 12.8.2 against the local production preview in headless Chrome 158. I used the default mobile simulation and desktop preset with fresh browser profiles. These measurements apply to the local build. These scores cover the version with eleven photos on the home page. The mobile résumé row uses the median of three runs at 81, 97 and 96. The first run had 540ms of blocking time. I served the production build from local temporary storage on port 4174 for this run. The browser checks used the same build on 4173. macOS marked files in the Documents checkout as dataless during testing. The first desktop résumé scores varied between 79, 100 and 56. In that last run the HTML alone took 2.89 seconds to arrive. The earlier reports are in the previous-preview directory of the verification archive. If files are offloaded, keep the build on disk before running audits.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---:|---:|---:|---:|---:|---:|
| Home, mobile | 98 | 100 | 100 | 100 | 2.2s | 0 |
| Home, desktop | 100 | 100 | 100 | 100 | 0.6s | 0 |
| Résumé, mobile | 96 | 100 | 100 | 100 | 2.7s | 0 |
| Résumé, desktop | 100 | 100 | 100 | 100 | 0.4s | 0 |

Chrome passed all six routes at widths of 320, 375, 768, 1024, 1440 and 1920px. No page overflowed horizontally. I checked headings, alt text, keyboard focus, case links, anchor navigation, next and back, direct visits with JavaScript off, the PDF bytes and file name, each photo link, touch and keyboard navigation, sound opt-in and persistence, and reduced motion. Axe reported no violations at 320 and 1440 on all routes or in the terminal and album. The AI Slop Detector source scan returned zero candidates. Repeat these checks after changing content or layout.
