// Compile the shared shell, keeping each page usable on static hosts and subpaths.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const slugs = {
  index: ['Understand others. Understand yourself.', '理解他人，理解自己。'],
  experience: ['First Look', '初见十问'],
  about: ['Our story', '我们的故事'],
  help: ['FAQ', '常见问题'],
  download: ['INVERTER for iPhone', 'iPhone 版'],
  privacy: ['Privacy', '隐私与数据'],
  pricing: ['Plans', '版本与价格'],
  product: ['Collection', '周边收藏'],
  checkout: ['Order preview', '订单预览'],
}
const shell = readFileSync('src/shell.html', 'utf8')
// Keep the privacy notice readable even when subresource requests stall.
function pageStyles(page) {
  if (page === 'privacy') {
    const css = ['site', 'privacy']
      .map((name) => readFileSync('css/' + name + '.css', 'utf8').replaceAll('url(../assets/', 'url(assets/'))
      .join('\n')
    return '<style>\n' + css + '</style>'
  }
  return '<link rel="stylesheet" href="css/site.css?v=1222b">\n' +
    (page === 'index' ? '' : '<link rel="stylesheet" href="css/chapters.css?v=1223c">')
}
for (const file of readdirSync('src').filter((x) => x.endsWith('.html') && x !== 'shell.html')) {
  const page = file.slice(0, -5),
    [en, zh] = slugs[page]
  const main = readFileSync('src/' + file, 'utf8')
  const css = page === 'experience' ? 'first-look' : ['product', 'checkout'].includes(page) ? 'shop' : ''
  const head =
    pageStyles(page) +
    (css ? '<link rel="stylesheet" href="css/' + css + '.css?v=1222b">' : '') +
    (page === 'index'
      ? '<link rel="preload" as="image" type="image/webp" href="assets/art/face.webp" fetchpriority="high">'
      : '')
  const html = shell
    .replace('<!--body-->', main)
    .replace('<!--head-->', head)
    .replaceAll('%%page%%', page)
    .replaceAll('%%en%%', en)
    .replaceAll('%%zh%%', zh)
    .replaceAll('%%url%%', page === 'index' ? '' : file)
    .replace(
      /\[\[(.*?)\|(.*?)\]\]/gs,
      (_, a, b) => '<span lang="en">' + a + '</span><span lang="zh-CN">' + b + '</span>',
    )
    .replaceAll('%%home%%', page === 'index' ? '' : 'index.html')
  if (html.includes('%%') || html.includes('[[')) throw Error('Unresolved token in ' + file)
  writeFileSync(file, html)
}
