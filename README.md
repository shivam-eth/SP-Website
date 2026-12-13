# Shivam Pandiya

My product portfolio and résumé at [shivampandiya.com](https://shivampandiya.com/). The site uses React, React Router and Vite. I serve each project as HTML so visitors can read the work before JavaScript loads.

Read [the handoff](HANDOFF.md) for the content map, design decisions, verification and deployment notes.

```sh
pnpm install --frozen-lockfile
pnpm exec vite --host 127.0.0.1 --port 5173
```

For a local production preview, run the following in the repository root.

```sh
pnpm lint
pnpm build
node scripts/check-pages.mjs
pnpm preview --host 127.0.0.1 --port 4173
```
