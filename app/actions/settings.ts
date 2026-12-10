"use server"

import { cache } from "react"
import { revalidatePath } from "next/cache"
import { headers } from "next/headers"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { siteSettings } from "@/lib/db/schema"
import { DEFAULT_SITE_SETTINGS } from "@/lib/default-settings"
import { logActivity } from "@/app/actions/audit"

async function requireAuth() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error("Unauthorized")
  return { userId: session.user.id, userName: session.user.name || "Unknown", userEmail: session.user.email || "unknown" }
}

// ─── Public: Get all site settings ──────────────────────────────────────────
// The layout, footer, contact section, WhatsApp button and quick-contact widget
// all call this during one render. React cache() runs the query once per
// request instead of 5+ times, so they don't compete for pool connections.
const loadSiteSettings = cache(async () => {
  try {
    const rows = await db.select().from(siteSettings)
    const map: Record<string, string> = { ...DEFAULT_SITE_SETTINGS }
    for (const row of rows) {
      map[row.key] = row.value
    }
    return map
  } catch (error) {
    console.warn("getSiteSettings error, returning defaults:", error)
    return { ...DEFAULT_SITE_SETTINGS }
  }
})

export async function getSiteSettings() {
  // Copy so callers can't mutate the shared per-request result.
  return { ...(await loadSiteSettings()) }
}

// ─── Admin: Save site settings ──────────────────────────────────────────────
export async function saveSiteSettings(data: Record<string, string>) {
  const u = await requireAuth()

  for (const [key, value] of Object.entries(data)) {
    await db
      .insert(siteSettings)
      .values({ key, value, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: siteSettings.key,
        set: { value, updatedAt: new Date() },
      })
  }

  await logActivity({ userId: u.userId, userName: u.userName, userEmail: u.userEmail, action: "Updated", target: "Site Settings", details: `Updated ${Object.keys(data).length} settings` })

  revalidatePath("/dipendra/settings")
  // Settings feed the root layout (JSON-LD, footer, contact widgets) of every cached page.
  revalidatePath("/", "layout")
  return { success: true }
}
