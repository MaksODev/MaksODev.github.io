/* Генерирует статические страницы кейсов: bcs.html, gazprombank.html, …
   с заголовком, описанием и превью для Telegram / LinkedIn.
   Запуск из папки сайта:  node tools/build-pages.js
   Домен задайте в SITE ниже (тот же, что в og:url на главной). */
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const SITE = 'https://maksodev.github.io';

const w = {}; new Function('window', fs.readFileSync(path.join(root, 'projects.js'), 'utf8'))(w);
const tpl = fs.readFileSync(path.join(root, 'case.html'), 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const first = a => Array.isArray(a) ? a[0] : a;
const clip = (s, n) => s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…';

for (const p of w.PROJECTS) {
  const title = first(p.card.title) + ' — Максим Овсяников';
  const desc = clip(first(p.card.desc).replace(/^Задача:\s*/, ''), 190);
  const img = SITE + '/' + String(p.card.img).replace(/\?.*$/, '');
  const url = SITE + '/' + p.id + '.html';
  let html = tpl;
  html = html.replace(/<title>[\s\S]*?<\/title>/, '<title>' + esc(title) + '</title>');
  html = html.replace(/<meta\s+name="description"[\s\S]*?\/>/, '<meta name="description" content="' + esc(desc) + '" />\n' +
    '    <meta property="og:title" content="' + esc(title) + '" />\n' +
    '    <meta property="og:description" content="' + esc(desc) + '" />\n' +
    '    <meta property="og:image" content="' + img + '" />\n' +
    '    <meta property="og:url" content="' + url + '" />\n' +
    '    <meta property="og:type" content="article" />\n' +
    '    <meta property="og:locale" content="ru_RU" />\n' +
    '    <meta name="twitter:card" content="summary_large_image" />\n' +
    '    <meta name="twitter:title" content="' + esc(title) + '" />\n' +
    '    <meta name="twitter:description" content="' + esc(desc) + '" />\n' +
    '    <meta name="twitter:image" content="' + img + '" />');
  html = html.replace('<script src="i18n.js', '<script>window.__CASE = "' + p.id + '";</script>\n    <script src="i18n.js');
  fs.writeFileSync(path.join(root, p.id + '.html'), html);
  console.log('built', p.id + '.html');
}
