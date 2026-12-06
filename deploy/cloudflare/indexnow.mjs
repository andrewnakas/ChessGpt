// Tells IndexNow search engines (Bing, Yandex, Seznam, Naver and others) that
// chessgpt.com's pages changed, so they recrawl them within hours instead of
// whenever they next pass by. Run after each web deploy:
//   node deploy/cloudflare/indexnow.mjs
// The key is public by design: IndexNow checks that https://chessgpt.com/<key>.txt
// holds it, which proves the ping comes from the site's owner.
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const HOST = 'chessgpt.com';
const staticDir = fileURLToPath(new URL('../../web/static/', import.meta.url));
const keyFile = readdirSync(staticDir).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('no IndexNow key file in web/static');
const key = readFileSync(staticDir + keyFile, 'utf8').trim();

const sitemap = readFileSync(staticDir + 'sitemap.xml', 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error('sitemap.xml lists no pages');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList })
});
// 200 = accepted, 202 = accepted while the key is being checked.
console.log(`IndexNow: ${res.status} for ${urlList.length} pages`);
if (res.status !== 200 && res.status !== 202) {
  console.error(await res.text());
  process.exit(1);
}
