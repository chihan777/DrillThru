import { db } from "@/lib/db"
import { projects, aboutSettings } from "@/lib/db/schema"
import { asc, getTableColumns } from "drizzle-orm"
import { WorkSectionClient } from "./work-section-client"
import { imageRef, mediaSrc } from "@/lib/media"

type Project = { id: number; title: string; category: string; description: string; image: string | null; link: string | null; color: string; order: number }

// No placeholder portfolio: if the DB is unavailable the section is hidden
// rather than showing made-up projects linking to example.com.
const FALLBACK_PROJECTS: Project[] = []

export async function WorkSection() {
  let projectRows: Project[] = []
  let settingsRows: { key: string; value: string }[] = []

  try {
    projectRows = await db
      .select({ ...getTableColumns(projects), image: imageRef(projects.image) })
      .from(projects)
      .orderBy(asc(projects.order))
  } catch (error) {
    // Drizzle wraps the driver error; the useful part (timeout, connection reset…) is in `cause`.
    console.error("⚠️  Projects DB query failed:", error instanceof Error ? (error.cause instanceof Error ? error.cause.message : error.message) : error)
    projectRows = FALLBACK_PROJECTS
  }

  try {
    settingsRows = await db.select().from(aboutSettings)
  } catch (error) {
    console.error("⚠️  AboutSettings DB query failed:", error instanceof Error ? error.message : error)
  }

  const settings: Record<string, string> = {}
  for (const row of settingsRows) {
    settings[row.key] = row.value
  }

  const withUrls = projectRows.map((p) => ({ ...p, image: mediaSrc("project", p.id, p.image) }))

  return <WorkSectionClient projects={withUrls} settings={settings} />
}
