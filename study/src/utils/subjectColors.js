// ─── Subject color palette (deterministic by name hash) ──────────────────────
const PALETTE = ['primary', 'orange', 'green', 'purple', 'blue', 'red']

function hashStr(str) {
  let h = 5381
  for (let i = 0; i < str.length; i++) h = ((h * 33) ^ str.charCodeAt(i)) >>> 0
  return h % PALETTE.length
}

/** Returns a Tailwind color name for a given subject string */
export function getSubjectColor(subject) {
  return subject ? PALETTE[hashStr(subject.toLowerCase())] : 'slate'
}

// ─── Difficulty config ────────────────────────────────────────────────────────
export const DIFFICULTY_CONFIG = {
  low: {
    color:       'green',
    label:       'Low',
    borderClass: 'border-l-emerald-400',
    dotClass:    'bg-emerald-400',
    ringClass:   'ring-emerald-200',
  },
  medium: {
    color:       'orange',
    label:       'Medium',
    borderClass: 'border-l-orange-400',
    dotClass:    'bg-orange-400',
    ringClass:   'ring-orange-200',
  },
  high: {
    color:       'red',
    label:       'High',
    borderClass: 'border-l-rose-500',
    dotClass:    'bg-rose-500',
    ringClass:   'ring-rose-200',
  },
}

// ─── Duration helpers ─────────────────────────────────────────────────────────
/** Formats minutes into a human-readable string */
export function fmtDuration(mins) {
  if (!mins) return '—'
  if (mins < 60) return `${mins}m`
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return m ? `${h}h ${m}m` : `${h}h`
}

/** Sums durationMins across an array of topics */
export function totalMins(topics) {
  return (topics || []).reduce((s, t) => s + (t.durationMins || 0), 0)
}

// ─── Date helpers ─────────────────────────────────────────────────────────────
const WEEKDAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const MONTHS_LONG = ['January','February','March','April','May','June','July','August','September','October','November','December']

/** Formats a YYYY-MM-DD string into a readable day header */
export function formatDayHeader(dateStr, todayStr) {
  const [y, m, d] = dateStr.split('-').map(Number)
  const label = `${WEEKDAYS[new Date(y, m - 1, d).getDay()]}, ${MONTHS_LONG[m - 1]} ${d}, ${y}`
  if (dateStr === todayStr) return `Today — ${label}`
  const tomorrow = offsetDate(todayStr, 1)
  if (dateStr === tomorrow) return `Tomorrow — ${label}`
  return label
}

/** Offsets a YYYY-MM-DD string by n days */
export function offsetDate(dateStr, n) {
  const [y, m, d] = dateStr.split('-').map(Number)
  const dt = new Date(y, m - 1, d + n)
  return [
    dt.getFullYear(),
    String(dt.getMonth() + 1).padStart(2, '0'),
    String(dt.getDate()).padStart(2, '0'),
  ].join('-')
}
