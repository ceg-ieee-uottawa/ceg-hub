// Reads the chapter's Luma calendar and writes public/events.json.
// Runs before every build, so the site ships a plain list and the page
// makes no call to Luma at runtime. Set LUMA_ICS to the calendar's
// "Subscribe > iCal" link, or edit the fallback below.
import fs from 'node:fs/promises'

// the chapter's calendar, cal-u510Y8aXqpPDzXo on Luma
const ICS =
  process.env.LUMA_ICS ??
  'https://api.lu.ma/ics/get?entity=calendar&id=cal-u510Y8aXqpPDzXo'
const OUT = new URL('../public/events.json', import.meta.url)

// minimal iCal reader: unfold the continuation lines, then split on VEVENT
function parse(ics) {
  const text = ics.replace(/\r\n[ \t]/g, '')
  return [...text.matchAll(/BEGIN:VEVENT([\s\S]*?)END:VEVENT/g)].map(([, body]) => {
    const field = (name) => body.match(new RegExp(`^${name}[^:]*:(.*)$`, 'm'))?.[1]?.trim()
    const raw = field('DTSTART')
    const description = field('DESCRIPTION') ?? ''
    return {
      title: field('SUMMARY') ?? 'Untitled',
      start: raw ? toIso(raw) : null,
      location: field('LOCATION') || undefined,
      // Luma writes no URL field, it puts the event page in the description
      url: field('URL') ?? description.match(/https:\/\/(?:lu\.ma|luma\.com)\/\S+/)?.[0] ?? '',
    }
  })
}

// Luma gives 20260328T180000Z, which Date does not accept as it stands
function toIso(v) {
  const m = v.match(/^(\d{4})(\d{2})(\d{2})T?(\d{2})?(\d{2})?(\d{2})?/)
  if (!m) return null
  const [, y, mo, d, h = '00', mi = '00', s = '00'] = m
  return `${y}-${mo}-${d}T${h}:${mi}:${s}Z`
}

async function main() {
  if (!ICS) {
    console.warn('fetch-luma: no LUMA_ICS set, writing an empty list')
    await fs.writeFile(OUT, '[]')
    return
  }
  const res = await fetch(ICS)
  if (!res.ok) throw new Error(`Luma answered ${res.status}`)

  const now = Date.now()
  const events = parse(await res.text())
    .filter((e) => e.start && new Date(e.start).getTime() > now) // upcoming only
    .sort((a, b) => a.start.localeCompare(b.start))
    .slice(0, 6)

  await fs.writeFile(OUT, JSON.stringify(events, null, 2))
  console.log(`fetch-luma: wrote ${events.length} events`)
}

// a calendar that is down must never break the build
main().catch(async (err) => {
  console.warn('fetch-luma:', err.message)
  await fs.writeFile(OUT, '[]')
})
