/**
 * The four seasons of public sauna hours. The current season (Finnish time) is marked after
 * hydration only, so the prerendered HTML never claims a moment it cannot know.
 */
import { Flame, Leaf, Snowflake, Sun } from 'lucide-react'
import { useSyncExternalStore } from 'react'
import { helsinkiParts } from '../data/open-status'
import { describeSeason, SEASONS, type Season } from '../data/schedule'

const ICONS: Record<Season['id'], typeof Sun> = { syksy: Leaf, talvi: Snowflake, kevat: Flame, kesa: Sun }

const noop = () => () => {}
const currentMonth = () => helsinkiParts(new Date()).month

export function useCurrentSeasonId(): Season['id'] | null {
  const month = useSyncExternalStore(noop, currentMonth, () => 0)
  return month ? (SEASONS.find((s) => s.months.includes(month))?.id ?? null) : null
}

export function SeasonHours({ tone = 'light', headingLevel = 3, compact = false }: { tone?: 'light' | 'dark'; headingLevel?: 3 | 4; compact?: boolean }) {
  const current = useCurrentSeasonId()
  const H = `h${headingLevel}` as 'h3'
  const dark = tone === 'dark'
  return (
    <ol className={`grid gap-3 sm:grid-cols-2 ${compact ? 'lg:grid-cols-1' : 'xl:grid-cols-4'}`}>
      {SEASONS.map((season) => {
        const Icon = ICONS[season.id]
        const isNow = current === season.id
        return (
          <li
            key={season.id}
            id={`kausi-${season.id}`}
            data-season={season.id}
            data-current={isNow || undefined}
            className={`relative flex flex-col gap-3 rounded-md border p-5 transition-colors ${
              dark
                ? isNow
                  ? 'border-glow bg-lake-2/60'
                  : 'border-white/15 bg-white/[0.04]'
                : isNow
                  ? 'border-ember bg-white shadow-[0_10px_30px_-18px_rgb(27_18_12/0.45)]'
                  : 'border-ink/12 bg-white/55'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <H className={`font-display text-2xl font-bold ${dark ? 'text-paper' : 'text-ink'}`}>{season.monthsLabel}</H>
              <Icon className={`size-5 shrink-0 ${dark ? 'text-ice-light' : 'text-ice-deep'}`} aria-hidden="true" />
            </div>
            <ul className={`space-y-1 text-[1.05rem] ${dark ? 'text-paper/90' : 'text-ink'}`}>
              {describeSeason(season).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            {isNow && (
              <p className={`mt-auto inline-flex w-fit rounded-full px-3 py-1 text-sm font-semibold ${dark ? 'bg-glow text-lake' : 'bg-ember text-white'}`}>
                Nyt menossa
              </p>
            )}
          </li>
        )
      })}
    </ol>
  )
}
