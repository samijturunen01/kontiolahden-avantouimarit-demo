/**
 * Live sauna status ("Sauna lämmin nyt – klo 20 asti") computed in the visitor's browser in
 * Finnish time (Europe/Helsinki), whatever the visitor's own time zone. Pure functions: the
 * component re-evaluates them every full minute and when the tab becomes visible again.
 */
import { EXCEPTIONS, formatTime, seasonForMonth, WEEKDAYS, type Weekday } from './schedule'

export interface HelsinkiParts {
  year: number
  month: number
  day: number
  weekday: Weekday
  minutes: number
}

const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Helsinki',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  weekday: 'short',
})

const WD: Record<string, Weekday> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

export function helsinkiParts(date: Date): HelsinkiParts {
  const p = Object.fromEntries(fmt.formatToParts(date).map((x) => [x.type, x.value]))
  return {
    year: Number(p.year),
    month: Number(p.month),
    day: Number(p.day),
    weekday: WD[p.weekday],
    minutes: Number(p.hour) * 60 + Number(p.minute),
  }
}

const iso = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`

/** Calendar day `offset` days after the given one (plain date arithmetic, no time zone). */
function addDays(y: number, m: number, d: number, offset: number) {
  const t = new Date(Date.UTC(y, m - 1, d + offset))
  return { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate(), weekday: t.getUTCDay() as Weekday }
}

/** Sauna slots of one calendar day: an announced exception, otherwise the season's weekly hours. */
export function slotsForDate(year: number, month: number, day: number, weekday: Weekday): Array<{ start: number; end: number; note?: string }> {
  const exception = EXCEPTIONS[iso(year, month, day)]
  if (exception) return exception.slots.map((s) => ({ ...s, note: exception.label }))
  return seasonForMonth(month)
    .slots.filter((s) => s.day === weekday)
    .map(({ start, end }) => ({ start, end }))
}

export type OpenStatus =
  | { state: 'open'; until: number; note?: string; text: string }
  | { state: 'later'; start: number; end: number; note?: string; text: string }
  | { state: 'closed'; dayOffset: number; weekday: Weekday; start: number; end: number; note?: string; text: string }
  | { state: 'none'; text: string }

export function openStatus(now: Date): OpenStatus {
  const t = helsinkiParts(now)
  const today = slotsForDate(t.year, t.month, t.day, t.weekday)
  const current = today.find((s) => t.minutes >= s.start && t.minutes < s.end)
  if (current) {
    return { state: 'open', until: current.end, note: current.note, text: `Sauna lämmin nyt – klo ${formatTime(current.end)} asti` }
  }
  const later = today.find((s) => s.start > t.minutes)
  if (later) {
    return { state: 'later', start: later.start, end: later.end, note: later.note, text: `Sauna lämpiää tänään klo ${formatTime(later.start)}` }
  }
  for (let offset = 1; offset <= 14; offset++) {
    const d = addDays(t.year, t.month, t.day, offset)
    const first = slotsForDate(d.year, d.month, d.day, d.weekday)[0]
    if (first) {
      const when = offset === 1 ? 'huomenna' : offset < 7 ? WEEKDAYS_ADESSIVE[d.weekday] : `${d.day}.${d.month}.`
      return {
        state: 'closed',
        dayOffset: offset,
        weekday: d.weekday,
        start: first.start,
        end: first.end,
        note: first.note,
        text: `Seuraava saunavuoro ${when} klo ${formatTime(first.start)}`,
      }
    }
  }
  return { state: 'none', text: 'Saunavuorot: katso kauden ajat' }
}

/** Weekday name of a date in Finnish time, e.g. for labels ("torstai"). */
export const weekdayName = (now: Date) => WEEKDAYS[helsinkiParts(now).weekday]

const WEEKDAYS_ADESSIVE: Record<Weekday, string> = {
  0: 'sunnuntaina',
  1: 'maanantaina',
  2: 'tiistaina',
  3: 'keskiviikkona',
  4: 'torstaina',
  5: 'perjantaina',
  6: 'lauantaina',
}
