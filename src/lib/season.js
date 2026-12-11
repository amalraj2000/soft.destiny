// Seasonal cursor themes. Edit this file to add festivals or fix dates.
//
// Each theme sets the cursor icon and the sparkles that burst on click.
// Preview any theme with ?season=<key> in the URL (e.g. ?season=diwali), ?season=none to turn off.
export const SEASONS = {
  christmas: { name: 'Christmas', icon: '🎅', burst: ['❄️', '⭐', '🎄', '🎁'] },
  newyear: { name: 'New Year', icon: '🎉', burst: ['🎊', '🎆', '✨', '🥂'] },
  republic: { name: 'Republic Day', icon: '🇮🇳', burst: ['🇮🇳', '🧡', '🤍', '💚'] },
  independence: { name: 'Independence Day', icon: '🇮🇳', burst: ['🇮🇳', '🧡', '🤍', '💚'] },
  holi: { name: 'Holi', icon: '🎨', burst: ['🌈', '💜', '💛', '💗', '💙'] },
  easter: { name: 'Easter', icon: '🐣', burst: ['🥚', '🐣', '🌷', '🐰'] },
  eid: { name: 'Eid', icon: '🌙', burst: ['🌙', '⭐', '✨', '🕌'] },
  vishu: { name: 'Vishu', icon: '🧨', burst: ['🎆', '🎇', '✨', '🧨'] },
  onam: { name: 'Onam', icon: 'maveli', burst: ['🌼', '🌸', '🏵️', '🌺'] },
  ganesh: { name: 'Ganesh Chaturthi', icon: '🐘', burst: ['🌺', '🪔', '🐘', '✨'] },
  navratri: { name: 'Navratri', icon: '🔱', burst: ['🌺', '🔱', '🏹', '✨'] },
  diwali: { name: 'Diwali', icon: '🪔', burst: ['🪔', '🎇', '✨', '🧨'] },
}

// ---- Dates that move every year (lunar / regional calendars) ----
// Inclusive local-date ranges, YYYY-MM-DD. These are the main day plus the run-up/after.
// Add next year's row each year, and VERIFY against an official calendar (drikpanchang.com,
// timeanddate.com). Islamic dates depend on moon sighting and can shift by a day.
// Rows marked (est.) were not confirmed against an official source.
const RANGES = [
  // 2026
  { key: 'holi', from: '2026-03-03', to: '2026-03-05' },
  { key: 'eid', from: '2026-03-19', to: '2026-03-21' }, // Eid al-Fitr
  { key: 'eid', from: '2026-05-26', to: '2026-05-28' }, // Eid al-Adha / Bakrid
  { key: 'onam', from: '2026-08-17', to: '2026-08-27' }, // Atham -> day after Thiruvonam (26 Aug)
  { key: 'ganesh', from: '2026-09-14', to: '2026-09-16' },
  { key: 'navratri', from: '2026-10-11', to: '2026-10-20' }, // through Dussehra (20 Oct)
  { key: 'diwali', from: '2026-11-07', to: '2026-11-09' }, // Diwali 8 Nov
  // 2027
  { key: 'eid', from: '2027-03-09', to: '2027-03-11' }, // Eid al-Fitr (est.)
  { key: 'holi', from: '2027-03-21', to: '2027-03-23' }, // (est.)
  { key: 'eid', from: '2027-05-16', to: '2027-05-18' }, // Eid al-Adha (est.)
  { key: 'onam', from: '2027-09-03', to: '2027-09-13' }, // Thiruvonam 12 Sep
  { key: 'ganesh', from: '2027-09-04', to: '2027-09-06' }, // (est.)
  { key: 'navratri', from: '2027-10-10', to: '2027-10-19' }, // (est.)
  { key: 'diwali', from: '2027-10-28', to: '2027-10-30' }, // (est.)
]

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

// Easter Sunday (Gregorian), computed - no table needed.
function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return new Date(y, month - 1, day)
}

// Returns a key of SEASONS, or null.
export function currentSeason(now = new Date()) {
  const forced = new URLSearchParams(window.location.search).get('season')
  if (forced) return SEASONS[forced] ? forced : null

  const today = iso(now)
  const m = now.getMonth() + 1, d = now.getDate()

  const hit = RANGES.find((r) => today >= r.from && today <= r.to)
  if (hit) return hit.key

  // Fixed dates
  if (m === 12) return 'christmas' // all of December
  if (m === 1 && d <= 2) return 'newyear'
  if (m === 1 && d === 26) return 'republic'
  if (m === 8 && d === 15) return 'independence'
  if (m === 4 && d >= 13 && d <= 16) return 'vishu' // Medam 1 is always 14 or 15 April

  // Easter: Good Friday -> Easter Monday
  const e = easter(now.getFullYear())
  const t = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  if (t >= e.getTime() - 2 * 86400000 && t <= e.getTime() + 86400000) return 'easter'

  return null
}
