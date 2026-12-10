// Notify Bing / Yandex / Seznam / Naver (IndexNow) that pages changed.
// Bing's index powers ChatGPT search and Microsoft Copilot, so this is the fastest
// legitimate way to get updated pages re-crawled (usually within hours).
// Google does NOT use IndexNow — use Search Console > URL Inspection > Request indexing.
//
// Run AFTER deploying (the key file must be live at https://www.drillthru.tech/156f126019b87b7e446c964f930805c9.txt):
//   node scripts/indexnow-submit.cjs            -> submits every URL in the live sitemap
//   node scripts/indexnow-submit.cjs /blog /services/seo-services-in-nepal   -> only these
const KEY = "156f126019b87b7e446c964f930805c9"
const HOST = "www.drillthru.tech"
const SITE = `https://${HOST}`

;(async () => {
  let urls = process.argv.slice(2).map((p) => (p.startsWith("http") ? p : SITE + (p.startsWith("/") ? p : "/" + p)))
  if (!urls.length) {
    const xml = await (await fetch(`${SITE}/sitemap.xml`)).text()
    urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  }
  const keyCheck = await fetch(`${SITE}/${KEY}.txt`)
  if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
    console.error(`Key file not live at ${SITE}/${KEY}.txt — deploy first.`)
    process.exit(1)
  }
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
  })
  console.log(`IndexNow: ${res.status} ${res.statusText} — submitted ${urls.length} URLs`)
  if (res.status >= 300) console.log(await res.text())
})()
