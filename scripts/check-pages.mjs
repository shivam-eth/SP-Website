// Run after vite build. Verify the HTML a visitor gets with scripting disabled.
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { routes, site, work } from '../src/data/story.js'

const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
const pages = new Map(routes.map(route => {
  const path = route === '/' ? '/index' : route
  return [route, readFileSync('dist' + path + '.html', 'utf8')]
}))

for (const [path, html] of pages) {
  assert.ok(sitemap.includes('<loc>' + site + path + '</loc>'), path)
  assert.ok(html.includes('rel="canonical" href="' + site + path + '"'), path)
  assert.equal(html.match(/<h1\b/g)?.length, 1, path)
  assert.match(html, /<main[^>]*>.+<\/main>/s)
  assert.ok(!html.includes('<!--app-->'), path)
  for (const [tag] of html.matchAll(/<img [^>]+>/g)) {
    assert.match(tag, /alt="[^"]+"/)
  }
  for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"]*|#[^"]+)"/g)) {
    const link = new URL(href, site + path)
    const page = pages.get(link.pathname)
    if (!page) assert.ok(existsSync('dist' + link.pathname), path + ' links to ' + href)
    if (link.hash) assert.ok(page?.includes('id="' + link.hash.slice(1) + '"'), href)
  }
}

for (const item of work) {
  assert.ok(pages.get('/').includes(item.summary))
  assert.ok(pages.get('/work/' + item.slug).includes(item.heading))
}
const resume = pages.get('/resume')
assert.ok(resume.includes('Senior Product Owner') && resume.includes('2024 to present'))
const [, pdf] = resume.match(/href="([^"]+\.pdf)" download="Shivam_Pandiya_Product_Manager_Resume.pdf"/)
assert.deepEqual(readFileSync('dist' + pdf), readFileSync('src/assets/Shivam_Pandiya_Resume.pdf'))
console.log('Verified ' + pages.size + ' pages, including route content, internal links, images and the résumé PDF.')
