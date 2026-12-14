// Run after vite build. Verify the HTML a visitor gets with scripting disabled.
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { contact, routes, site, work } from '../src/data/story.js'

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
  assert.match(html, /<button[^>]+aria-label="Sound"[^>]+aria-pressed="false"/)
  assert.match(html, /<button[^>]+aria-label="Open terminal"[^>]+aria-haspopup="dialog"/)
  assert.ok(html.includes('<span>Terminal</span>'), path)
  assert.ok(html.includes('href="' + contact.telegram + '"'), path)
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
const collage = pages.get('/').split('class="prints"')[1].split('</div>')[0]
assert.equal(new Set([...collage.matchAll(/src="(\/life\/[^"]+)"/g)].map(match => match[1])).size, 11)
assert.equal(collage.match(/class="print"/g).length, 11)
const smallPhotos = [...collage.matchAll(/srcSet="(\/life\/small\/[^"]+)"/gi)]
assert.equal(smallPhotos.length, 11)
for (const [, file] of smallPhotos) assert.ok(existsSync('dist' + file), file)
const resume = pages.get('/resume')
assert.ok(resume.includes('Senior Product Owner') && resume.includes('2024 to present'))
const [, pdf] = resume.match(/href="([^"]+\.pdf)" download="Shivam_Pandiya_Product_Manager_Resume.pdf"/)
assert.deepEqual(readFileSync('dist' + pdf), readFileSync('src/assets/Shivam_Pandiya_Resume.pdf'))
console.log('Verified ' + pages.size + ' pages, including route content, internal links, images and the résumé PDF.')

// Keep the text-only and visual versions of the résumé in sync.
const { experiences, projects, skills } = await import('../src/data/resumeData.js')
for (const { roles, duration } of experiences) {
  for (const [role, date] of roles) {
    assert.ok(resume.includes('<strong>' + role + '</strong><span>' + (date || duration) + '</span>'), role)
  }
}
for (const { slug, illustration } of projects) {
  const dir = illustration ? '/artwork/' : '/work-images/'
  assert.ok(resume.includes('id="' + slug + '"'), slug)
  for (const suffix of ['', '-small']) {
    const src = dir + slug + suffix + '.webp'
    assert.ok(resume.includes(src) && existsSync('dist' + src), src)
  }
}
for (const { area, example } of skills) {
  const project = projects.find(item => item.name === example)
  assert.ok(project && resume.includes('href="/resume#' + project.slug + '"'), area)
}
console.log('Verified dates, skill examples and both image sizes for all ' + projects.length + ' projects.')

assert.ok(pages.has('/work/tomi') && pages.get('/').includes('/work/vuelo'))
assert.ok(collage.indexOf('puppy-holding') < collage.indexOf('marathon-tuffman'))
assert.ok(resume.includes('id="summary"') && resume.includes('exceeded $250K in one quarter'))
assert.doesNotMatch(resume, /recurring revenue/i)
assert.equal(new Set(projects.map(item => item.slug)).size, projects.length)

const { firstRound, advance, questions } = await import('../src/components/rounds.js')
for (const agree of [true, false]) {
  let round = firstRound
  for (const [index, question] of questions.entries()) {
    assert.equal(round.index, index)
    assert.equal(advance(round, 'next'), undefined)
    const choice = agree ? question.answer : 1 - question.answer
    round = advance(round, String(choice + 1))
    assert.equal(round.score, agree ? index + 1 : 0)
    assert.equal(advance(round, '1'), undefined)
    round = advance(round, 'next')
  }
  assert.equal(round, undefined)
}
console.log('Verified decision scoring and boundaries.')
