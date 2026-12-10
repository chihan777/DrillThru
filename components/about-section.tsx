import { db } from "@/lib/db"
import { aboutSettings, aboutValues, aboutTeam } from "@/lib/db/schema"
import { asc, getTableColumns } from "drizzle-orm"
import { AboutSectionClient } from "./about-section-client"
import { imageRef, mediaSrc } from "@/lib/media"

const FALLBACK_VALUES = [
  { id: 1, icon: "Target", title: "Mission-Driven", description: "Every project starts with understanding your goals and delivering measurable results.", order: 1 },
  { id: 2, icon: "Award", title: "Quality First", description: "We never cut corners — clean code, modern design, and best practices always.", order: 2 },
  { id: 3, icon: "Users", title: "Client-Centric", description: "Your success is our success. We work as an extension of your team.", order: 3 },
  { id: 4, icon: "Rocket", title: "Innovation", description: "We stay ahead of trends so your business stays ahead of the competition.", order: 4 },
]

type TeamMember = { id: number; name: string; role: string; initial: string; description: string | null; email: string | null; linkedin: string | null; github: string | null; image: string | null; order: number }

// No placeholder people: if the DB is unavailable the team block is hidden.
const FALLBACK_TEAM: TeamMember[] = []

export async function AboutSection() {
  let settingsRows: { key: string; value: string }[] = []
  let values: typeof FALLBACK_VALUES = []
  let team: TeamMember[] = []

  try {
    ;[settingsRows, values, team] = await Promise.all([
      db.select().from(aboutSettings),
      db.select().from(aboutValues).orderBy(asc(aboutValues.order)),
      db.select({ ...getTableColumns(aboutTeam), image: imageRef(aboutTeam.image) }).from(aboutTeam).orderBy(asc(aboutTeam.order)),
    ])
  } catch (error) {
    console.warn("⚠️  Database unavailable – using fallback about section data")
    values = FALLBACK_VALUES
    team = FALLBACK_TEAM
  }

  const settings: Record<string, string> = {}
  for (const row of settingsRows) {
    settings[row.key] = row.value
  }

  return (
    <AboutSectionClient
      settings={settings}
      values={values}
      team={team.map((m) => ({ ...m, image: mediaSrc("team", m.id, m.image) }))}
    />
  )
}
