import { db } from "@/lib/db"
import { testimonials, aboutSettings } from "@/lib/db/schema"
import { asc, getTableColumns } from "drizzle-orm"
import { TestimonialsSectionClient } from "./testimonials-section-client"
import { imageRef, mediaSrc } from "@/lib/media"

type Testimonial = { id: number; name: string; role: string; company: string | null; content: string; rating: number; image: string | null; order: number }

// No invented testimonials: if the DB is unavailable the section is hidden.
const FALLBACK_TESTIMONIALS: Testimonial[] = []

export async function TestimonialsSection() {
  let rows: Testimonial[] = []
  let settingsRows: { key: string; value: string }[] = []

  try {
    ;[rows, settingsRows] = await Promise.all([
      db.select({ ...getTableColumns(testimonials), image: imageRef(testimonials.image) }).from(testimonials).orderBy(asc(testimonials.order)),
      db.select().from(aboutSettings),
    ])
  } catch (error) {
    console.warn("⚠️  Database unavailable – using fallback testimonials")
    rows = FALLBACK_TESTIMONIALS
  }

  const settings: Record<string, string> = {}
  for (const row of settingsRows) {
    settings[row.key] = row.value
  }

  return (
    <TestimonialsSectionClient
      testimonials={rows.map((t) => ({ ...t, image: mediaSrc("testimonial", t.id, t.image) }))}
      settings={settings}
    />
  )
}
