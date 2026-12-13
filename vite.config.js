import { build, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { routes, site } from './src/data/story.js'

// Use the same route tree, asset imports and HTML template in dev and production.
function staticPages() {
  let devServer
  return {
    name: 'portfolio-pages',
    configureServer(server) { devServer = server },
    async transformIndexHtml(html, ctx) {
      if (!devServer) return html
      const { render } = await devServer.ssrLoadModule('/src/entry-server.jsx')
      const path = new URL(ctx.originalUrl || ctx.path, site).pathname
      return render(html, path === '/index.html' ? '/' : path)
    },
    async closeBundle() {
      if (devServer) return
      await build({
        configFile: false,
        plugins: [react()],
        build: { ssr: 'src/entry-server.jsx', outDir: 'dist-ssr', copyPublicDir: false },
      })
      const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')))
      const html = await readFile('dist/index.html', 'utf8')
      for (const path of routes) {
        const target = path === '/' ? 'dist/index.html' : 'dist' + path + '.html'
        await mkdir(dirname(target), { recursive: true })
        await writeFile(target, await render(html, path))
      }
      const urls = routes.map(path => '  <url><loc>' + site + path + '</loc></url>')
      await writeFile('dist/sitemap.xml', [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls, '</urlset>', '',
      ].join('\n'))
    },
  }
}

export default defineConfig({
  plugins: [react(), staticPages()],
  ssr: { resolve: { externalConditions: ['node', 'module-sync'] } },
})
