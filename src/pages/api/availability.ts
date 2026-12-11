import type { APIRoute } from 'astro'

// Runs on demand (a Vercel function), not at build time.
export const prerender = false

/**
 * Booked dates for each home, read from the Airbnb calendar export (iCal).
 *
 * Setup (once): in Airbnb, open each listing → Calendar → Availability → "Connect to another website"
 * → copy the "Export calendar" link. In Vercel → Project Settings → Environment Variables add:
 *   AIRBNB_ICAL_COZY   = <export link for Peaceful Cozy>
 *   AIRBNB_ICAL_LUXURY = <export link for Peaceful Luxury>
 * Until then this returns { configured: false } and the site simply asks guests to confirm on WhatsApp.
 */
const FEEDS: Record<string, string | undefined> = {
  cozy: process.env.AIRBNB_ICAL_COZY,
  luxury: process.env.AIRBNB_ICAL_LUXURY,
}

type Range = { start: string; end: string } // ISO dates; end is the check-out day (not booked)

function parseIcal(text: string): Range[] {
  const ranges: Range[] = []
  // Unfold folded lines, then walk the events
  const lines = text.replace(/\r?\n[ \t]/g, '').split(/\r?\n/)
  let start = ''
  let end = ''
  for (const line of lines) {
    if (line.startsWith('BEGIN:VEVENT')) {
      start = ''
      end = ''
    } else if (line.startsWith('DTSTART')) {
      start = line.split(':').pop()!.slice(0, 8)
    } else if (line.startsWith('DTEND')) {
      end = line.split(':').pop()!.slice(0, 8)
    } else if (line.startsWith('END:VEVENT') && start && end) {
      const iso = (d: string) => `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`
      ranges.push({ start: iso(start), end: iso(end) })
    }
  }
  return ranges
}

const json = (body: unknown, status = 200, cache = 'public, s-maxage=900, stale-while-revalidate=3600') =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': cache },
  })

export const GET: APIRoute = async ({ url }) => {
  const home = url.searchParams.get('home') ?? ''
  if (!(home in FEEDS)) return json({ error: 'Unknown home' }, 400, 'no-store')

  const feed = FEEDS[home]
  if (!feed) return json({ configured: false })

  try {
    const feedUrl = new URL(feed)
    if (!/(^|\.)airbnb\.[a-z.]+$/.test(feedUrl.hostname)) return json({ configured: false })
    const res = await fetch(feedUrl, { headers: { Accept: 'text/calendar' } })
    if (!res.ok) throw new Error(`Calendar responded ${res.status}`)
    const today = new Date().toISOString().slice(0, 10)
    const booked = parseIcal(await res.text()).filter((r) => r.end > today)
    return json({ configured: true, booked })
  } catch {
    // Never block a booking request because the calendar is unreachable
    return json({ configured: false, error: 'Calendar unavailable' }, 200, 'public, s-maxage=60')
  }
}
