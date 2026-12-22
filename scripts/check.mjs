import { existsSync, readFileSync, statSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve, dirname } from 'node:path'
import { strict as assert } from 'node:assert'

const root = fileURLToPath(new URL('../', import.meta.url))
const pages = readdirSync(root).filter((name) => name.endsWith('.html'))
const read = (p) => readFileSync(resolve(root, p), 'utf8')
function check(name, location) {
  if (/^(mailto:|https?:|data:)/.test(location)) return
  const [path, id] = location.split('#')
  const dest = path ? resolve(root, dirname(name), path.split('?')[0]) : resolve(root, name)
  assert.ok(existsSync(dest) && statSync(dest).isFile(), name + ': missing ' + location)
  if (id) assert.ok(read(dest).includes('id="' + id + '"'), name + ': missing anchor ' + location)
}
for (const page of pages) {
  const content = read(page)
  assert.ok(content.includes('<title') && content.includes('INVERTER') && !content.includes('[['))
  const ids = [...content.matchAll(/\sid="(.*?)"/g)].map((match) => match[1])
  assert.equal(new Set(ids).size, ids.length, 'Duplicate IDs on ' + page)
  for (const m of content.matchAll(/\s(?:href|src|data-src)="([^"]+)"/g)) check(page, m[1])
}
for (const file of readdirSync(resolve(root, 'css')).filter((name) => name.endsWith('.css'))) {
  for (const m of read('css/' + file).matchAll(/url\(["']?([^'")]+)["']?\)/g)) check('css/' + file, m[1])
}
for (const file of readdirSync(resolve(root, 'js')).filter((name) => name.endsWith('.js'))) {
  for (const m of read('js/' + file).matchAll(/(?:from\s*|import\()["'](\.\/[^'"]+)/g))
    check('js/' + file, m[1])
}
const questions = JSON.parse(read('assets/questions.json'))
assert.equal(questions.length, 10)
for (const q of questions) {
  assert.equal(q.options.length, 4)
  for (const lang of ['en', 'zh'])
    assert.ok(q.question[lang] && q.options.every((a) => a.text[lang] && a.echo[lang]))
}
assert.equal(read('CNAME').trim(), 'soulmark.cn')
console.log(
  pages.length +
    ' pages, local links, anchors, dependencies, bilingual question set and custom domain OK',
)
