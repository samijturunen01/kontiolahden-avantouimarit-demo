import { describe, expect, it } from 'vitest'
import { helsinkiParts, openStatus, slotsForDate } from './open-status'
import { describeSeason, SEASONS } from './schedule'

/** A moment given in Finnish local time, with the UTC offset of that date (+02 winter, +03 summer). */
const fi = (local: string, offset = '+02:00') => new Date(`${local}${offset}`)

describe('helsinkiParts', () => {
  it('reads Finnish time whatever the machine time zone', () => {
    const p = helsinkiParts(new Date('2027-01-12T15:30:00Z')) // 17.30 in Helsinki (winter, UTC+2)
    expect(p).toMatchObject({ year: 2027, month: 1, day: 12, weekday: 2, minutes: 17 * 60 + 30 })
  })
  it('handles summer time (UTC+3)', () => {
    const p = helsinkiParts(new Date('2027-07-06T14:00:00Z'))
    expect(p.minutes).toBe(17 * 60)
  })
})

describe('openStatus', () => {
  it('is open during a winter tuesday shift', () => {
    const s = openStatus(fi('2027-01-12T18:15:00'))
    expect(s.state).toBe('open')
    expect(s.text).toBe('Sauna lämmin nyt – klo 20 asti')
  })

  it('opens later the same day before the shift', () => {
    const s = openStatus(fi('2027-01-12T09:00:00'))
    expect(s.state).toBe('later')
    expect(s.text).toBe('Sauna lämpiää tänään klo 17')
  })

  it('is open exactly at the opening minute', () => {
    expect(openStatus(fi('2027-01-12T17:00:00')).state).toBe('open')
  })

  it('is closed exactly at the closing minute and names the next shift', () => {
    const s = openStatus(fi('2027-01-12T20:00:00'))
    expect(s.state).toBe('closed')
    expect(s.text).toBe('Seuraava saunavuoro torstaina klo 17')
  })

  it('says "huomenna" for the next day', () => {
    const s = openStatus(fi('2027-01-13T12:00:00')) // wednesday → thursday
    expect(s.text).toBe('Seuraava saunavuoro huomenna klo 17')
  })

  it('uses the longer saturday shift in winter', () => {
    const s = openStatus(fi('2027-01-16T15:30:00'))
    expect(s).toMatchObject({ state: 'open', until: 20 * 60 })
  })

  it('weekend: sunday points to tuesday', () => {
    const s = openStatus(fi('2027-01-17T12:00:00'))
    expect(s.text).toBe('Seuraava saunavuoro tiistaina klo 17')
  })

  it('autumn saturday shift starts at 17', () => {
    expect(openStatus(fi('2027-10-16T16:00:00', '+03:00')).text).toBe('Sauna lämpiää tänään klo 17')
  })

  it('summer: only tuesdays, in summer time', () => {
    expect(openStatus(fi('2027-07-06T17:30:00', '+03:00')).state).toBe('open')
    const thu = openStatus(fi('2027-07-08T18:00:00', '+03:00'))
    expect(thu.state).toBe('closed')
    expect(thu.text).toBe('Seuraava saunavuoro tiistaina klo 17')
  })

  it('uses the announced christmas eve exception', () => {
    expect(slotsForDate(2026, 12, 24, 4)).toEqual([{ start: 13 * 60, end: 15 * 60, note: 'Jouluaatto' }])
    expect(openStatus(fi('2026-12-24T14:00:00'))).toMatchObject({ state: 'open', text: 'Sauna lämmin nyt – klo 15 asti' })
    expect(openStatus(fi('2026-12-24T18:00:00')).state).toBe('closed')
  })
})

describe('describeSeason', () => {
  it('groups days with the same hours', () => {
    expect(describeSeason(SEASONS.find((s) => s.id === 'talvi')!)).toEqual(['Tiistaisin ja torstaisin klo 17–20', 'Lauantaisin klo 15–20'])
    expect(describeSeason(SEASONS.find((s) => s.id === 'kesa')!)).toEqual(['Tiistaisin klo 17–20'])
  })
})
