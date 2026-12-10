// Applies the SEO pass from scripts/blog-seo-data.cjs to every blog post and publishes it:
// focus/secondary keywords, meta title/description, card excerpt, cover image (WebP from
// tmp-blog-seo/covers/<slug>.webp, stored as a data URI and served via /media/post-cover/...),
// cover alt text and small intro/internal-link edits. Post 1 gets the rewritten content in
// scripts/blog-content/.
//
//   node --env-file=.env scripts/publish-blog-seo.cjs            -> dry run (prints changes)
//   node --env-file=.env scripts/publish-blog-seo.cjs --apply    -> writes + publishes
//
// Writes tmp-blog-seo/before-after.json for the report. Run scripts/backup first (done:
// scripts/backup-blog-posts-*.json). After applying, revalidate the live site (see report).
const { Client } = require("pg")
const fs = require("fs")
const path = require("path")
const data = require("./blog-seo-data.cjs")

const APPLY = process.argv.includes("--apply")
const ROOT = path.resolve(__dirname, "..")
const COVERS = path.join(ROOT, "tmp-blog-seo", "covers")
const CONTENT_OVERRIDES = { 1: "blog-content/post-1-why-digital-marketing-not-working.md" }

function editContent(id, content) {
  const m = data[id]
  if (CONTENT_OVERRIDES[id]) return fs.readFileSync(path.join(__dirname, CONTENT_OVERRIDES[id]), "utf8").trim()
  let out = content.replace(/\r\n/g, "\n").trim()
  const [first, ...rest] = out.split(/\n\s*\n/)
  let intro = first
  if (m.introReplace) {
    if (!intro.includes(m.introReplace[0])) throw new Error(`#${id}: intro text to replace not found`)
    intro = intro.replace(m.introReplace[0], m.introReplace[1])
  }
  if (m.introPrepend && !intro.startsWith(m.introPrepend)) intro = `${m.introPrepend} ${intro}`
  out = [intro, ...rest].join("\n\n")
  for (const link of m.extraLinks || []) {
    if (out.includes(link.text)) continue
    const start = out.indexOf(link.section + "\n")
    if (start < 0) throw new Error(`#${id}: section "${link.section}" not found`)
    const next = out.indexOf("\n## ", start + link.section.length)
    const at = next < 0 ? out.length : next
    out = `${out.slice(0, at).trimEnd()}\n\n${link.text}\n${out.slice(at)}`
  }
  if (/^#\s/m.test(out)) throw new Error(`#${id}: content has an H1`)
  return out
}

module.exports = { editContent }

if (require.main === module) (async () => {
  const c = new Client({ connectionString: process.env.DATABASE_URL.replace(/[?&]sslmode=[^&]*/, ""), ssl: { rejectUnauthorized: false } })
  await c.connect()
  const { rows } = await c.query(
    `select id, title, slug, excerpt, content, "metaTitle", "metaDescription", "coverImageAlt", "focusKeyword", "secondaryKeywords", published, length("coverImage") as "coverLen" from blog_posts order by id`,
  )
  const report = []
  for (const p of rows) {
    const m = data[p.id]
    if (!m) { console.log(`#${p.id} ${p.slug}: no SEO data, skipped`); continue }
    const coverFile = path.join(COVERS, `${p.slug}.webp`)
    if (!fs.existsSync(coverFile)) throw new Error(`#${p.id}: missing cover ${coverFile}`)
    const cover = fs.readFileSync(coverFile)
    const next = {
      title: m.title || p.title,
      excerpt: m.excerpt,
      content: editContent(p.id, p.content),
      metaTitle: m.metaTitle,
      metaDescription: m.metaDescription,
      coverImage: `data:image/webp;base64,${cover.toString("base64")}`,
      coverImageAlt: m.coverImageAlt,
      focusKeyword: m.focusKeyword,
      secondaryKeywords: m.secondaryKeywords,
    }
    for (const [k, max] of [["metaTitle", 60], ["metaDescription", 155], ["coverImageAlt", 125]]) {
      if (next[k].length > max) throw new Error(`#${p.id}: ${k} is ${next[k].length} chars (max ${max})`)
    }
    report.push({
      id: p.id,
      slug: p.slug,
      url: `/blog/${p.slug}`,
      wasPublished: p.published,
      before: { title: p.title, metaTitle: p.metaTitle, metaDescription: p.metaDescription, excerpt: p.excerpt, focusKeyword: p.focusKeyword, secondaryKeywords: p.secondaryKeywords, cover: p.coverLen ? "yes" : "none", words: p.content.split(/\s+/).length },
      after: { title: next.title, metaTitle: next.metaTitle, metaDescription: next.metaDescription, excerpt: next.excerpt, focusKeyword: next.focusKeyword, secondaryKeywords: next.secondaryKeywords, cover: `${p.slug}.webp (1200x630, ${(cover.length / 1024).toFixed(1)} KB)`, coverAlt: next.coverImageAlt, words: next.content.split(/\s+/).length },
      contentChanged: next.content !== p.content.replace(/\r\n/g, "\n").trim(),
    })
    console.log(`#${p.id} ${p.slug}: ${p.published ? "published" : "draft -> published"}, content ${report.at(-1).contentChanged ? "edited" : "unchanged"}, cover ${(cover.length / 1024).toFixed(1)} KB`)
    if (APPLY) {
      await c.query(
        `update blog_posts set title=$2, excerpt=$3, content=$4, "metaTitle"=$5, "metaDescription"=$6, "coverImage"=$7, "coverImageAlt"=$8, "focusKeyword"=$9, "secondaryKeywords"=$10, published=true, "updatedAt"=now() where id=$1`,
        [p.id, next.title, next.excerpt, next.content, next.metaTitle, next.metaDescription, next.coverImage, next.coverImageAlt, next.focusKeyword, next.secondaryKeywords],
      )
    }
  }
  fs.writeFileSync(path.join(ROOT, "tmp-blog-seo", "before-after.json"), JSON.stringify(report, null, 2))
  console.log(APPLY ? `Applied and published ${report.length} posts.` : `Dry run: ${report.length} posts would be updated. Re-run with --apply.`)
  await c.end()
})().catch((e) => { console.error(e.message); process.exit(1) })
