// Local helper for generating blog cover images (1200x630 WebP).
// Serves generator.html, which draws each cover on a <canvas> and POSTs the WebP
// back here; files are written to tmp-blog-seo/covers/<slug>.webp.
// Run: node --env-file=.env scripts/blog-covers/server.cjs   (then open http://localhost:4599)
const http = require("http")
const fs = require("fs")
const path = require("path")
const { Client } = require("pg")

const ROOT = path.resolve(__dirname, "..", "..")
const OUT = path.join(ROOT, "tmp-blog-seo", "covers")
fs.mkdirSync(OUT, { recursive: true })
const data = require("../blog-seo-data.cjs")

async function posts() {
  const c = new Client({ connectionString: process.env.DATABASE_URL.replace(/[?&]sslmode=[^&]*/, ""), ssl: { rejectUnauthorized: false } })
  await c.connect()
  const r = await c.query(`select id, slug from blog_posts order by id`)
  await c.end()
  return r.rows.filter((p) => data[p.id]).map((p) => ({ id: p.id, slug: p.slug, ...data[p.id].cover }))
}

http
  .createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://localhost")
      if (req.method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" })
        return res.end(fs.readFileSync(path.join(__dirname, "generator.html")))
      }
      if (req.method === "GET" && url.pathname === "/logo.webp") {
        res.writeHead(200, { "Content-Type": "image/webp" })
        return res.end(fs.readFileSync(path.join(ROOT, "public", "logo-96.webp")))
      }
      if (req.method === "GET" && url.pathname === "/covers.json") {
        res.writeHead(200, { "Content-Type": "application/json" })
        return res.end(JSON.stringify(await posts()))
      }
      if (req.method === "POST" && url.pathname === "/save") {
        const slug = String(url.searchParams.get("slug") || "")
        if (!/^[a-z0-9-]+$/.test(slug)) throw new Error("bad slug")
        let body = ""
        for await (const chunk of req) body += chunk
        const m = /^data:image\/webp;base64,(.+)$/.exec(body)
        if (!m) throw new Error("expected webp data URL")
        const buf = Buffer.from(m[1], "base64")
        fs.writeFileSync(path.join(OUT, `${slug}.webp`), buf)
        res.writeHead(200, { "Content-Type": "application/json" })
        return res.end(JSON.stringify({ slug, bytes: buf.length }))
      }
      res.writeHead(404)
      res.end("not found")
    } catch (e) {
      res.writeHead(500)
      res.end(String(e))
    }
  })
  .listen(4599, () => console.log("blog cover generator on http://localhost:4599"))
