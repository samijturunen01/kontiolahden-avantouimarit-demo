/**
 * Public sauna hours ("yleiset saunavuorot") – verified facts, docs/CONTENT_SOURCES.md:
 * the club's own website page "Yleistä" (updated 1.11.2026) and Facebook posts 19.9.2026,
 * 1.12.2026 and 16.12.2026. The visible hour lists and the live status read this one source.
 */

/** 0 = sunday … 6 = saturday (Date.getDay order). */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6

export interface Slot {
  day: Weekday
  /** Minutes from midnight, Finnish time. */
  start: number
  end: number
}

export interface Season {
  id: 'syksy' | 'talvi' | 'kevat' | 'kesa'
  label: string
  /** Months 1–12 the season covers. */
  months: readonly number[]
  monthsLabel: string
  slots: readonly Slot[]
}

const h = (hours: number) => hours * 60

export const WEEKDAYS: Record<Weekday, string> = {
  0: 'sunnuntai',
  1: 'maanantai',
  2: 'tiistai',
  3: 'keskiviikko',
  4: 'torstai',
  5: 'perjantai',
  6: 'lauantai',
}

export const WEEKDAYS_PLURAL: Record<Weekday, string> = {
  0: 'sunnuntaisin',
  1: 'maanantaisin',
  2: 'tiistaisin',
  3: 'keskiviikkoisin',
  4: 'torstaisin',
  5: 'perjantaisin',
  6: 'lauantaisin',
}

export const SEASONS: readonly Season[] = [
  {
    id: 'syksy',
    label: 'Syksy',
    months: [10, 11],
    monthsLabel: 'Loka–marraskuu',
    slots: [
      { day: 2, start: h(17), end: h(20) },
      { day: 4, start: h(17), end: h(20) },
      { day: 6, start: h(17), end: h(20) },
    ],
  },
  {
    id: 'talvi',
    label: 'Talvi',
    months: [12, 1, 2, 3, 4],
    monthsLabel: 'Joulu–huhtikuu',
    slots: [
      { day: 2, start: h(17), end: h(20) },
      { day: 4, start: h(17), end: h(20) },
      { day: 6, start: h(15), end: h(20) },
    ],
  },
  {
    id: 'kevat',
    label: 'Kevät',
    months: [5],
    monthsLabel: 'Toukokuu',
    slots: [
      { day: 2, start: h(17), end: h(20) },
      { day: 4, start: h(17), end: h(20) },
      { day: 6, start: h(17), end: h(20) },
    ],
  },
  {
    id: 'kesa',
    label: 'Kesä',
    months: [6, 7, 8, 9],
    monthsLabel: 'Kesä–syyskuu',
    slots: [{ day: 2, start: h(17), end: h(20) }],
  },
]

/**
 * Announced exceptions, by date (YYYY-MM-DD, Finnish time). `slots: []` = closed that day.
 * Source: Facebook 16.12.2026 "Jouluaattona sauna lämmin klo 13.00–15.00, muuten vuoden
 * vaihteessa normaalit saunavuorot."
 */
export const EXCEPTIONS: Readonly<Record<string, { label: string; slots: ReadonlyArray<{ start: number; end: number }> }>> = {
  '2026-12-24': { label: 'Jouluaatto', slots: [{ start: h(13), end: h(15) }] },
}

export function seasonForMonth(month: number): Season {
  return SEASONS.find((s) => s.months.includes(month)) ?? SEASONS[0]
}

/** "17–20" or "15–20" (with an en dash). Minutes are shown only when needed ("17.30–20"). */
export function formatTime(minutes: number): string {
  const hh = Math.floor(minutes / 60)
  const mm = minutes % 60
  return mm ? `${hh}.${String(mm).padStart(2, '0')}` : String(hh)
}

export function formatRange(start: number, end: number): string {
  return `${formatTime(start)}\u2013${formatTime(end)}`
}

/** Groups a season's slots by time range: "tiistaisin ja torstaisin klo 17–20". */
export function describeSeason(season: Season): string[] {
  const byRange = new Map<string, Weekday[]>()
  for (const s of season.slots) {
    const key = formatRange(s.start, s.end)
    byRange.set(key, [...(byRange.get(key) ?? []), s.day])
  }
  return [...byRange.entries()].map(([range, days]) => {
    const names = days.map((d) => WEEKDAYS_PLURAL[d])
    const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} ja ${names.at(-1)}` : names[0]
    return `${list[0].toUpperCase()}${list.slice(1)} klo ${range}`
  })
}
