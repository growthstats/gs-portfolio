import Image from 'next/image'
import Heading from '@/ui/Heading'
import { getDictionary, type Dictionary } from '@/i18n'
import type { Lang } from '@/lib/i18n'

type StepId = keyof Dictionary['process']['steps']

// Artwork supplied by Growth Stats: 512px black circles, shown at 56px.
const ICONS: Record<StepId, string> = {
  audit: '/images/process/audit.png',
  optimize: '/images/process/optimize.png',
  measure: '/images/process/measure.png',
}

/**
 * The "Our Process" cards. The Sanity type is still called `team.placeholder`, from when this
 * section introduced the team; renaming it would mean migrating content.
 */
export default function TeamPlaceholder({
  lang,
  className = '',
}: Readonly<{ lang: Lang; className?: string }>) {
  const { process } = getDictionary(lang)

  return (
    <div aria-label={process.label} className={`w-full px-4 py-2 sm:px-6 lg:px-10 ${className}`}>
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {(Object.keys(ICONS) as StepId[]).map((id) => (
            <div
              key={id}
              className="flex flex-col items-center gap-2 overflow-visible rounded-3xl px-6 py-8 text-center shadow-(--shadow-card) transition-shadow duration-300"
            >
              <div
                className="flex h-20 w-20 items-center justify-center rounded-2xl shadow-(--shadow-badge)"
                aria-hidden
              >
                <Image src={ICONS[id]} alt="" width={56} height={56} />
              </div>

              <Heading as="h3" variant="h5" className="mt-3 text-center">
                {process.steps[id].title}
              </Heading>

              <ul className="list-disc space-y-1 ps-5 text-start text-body leading-body text-ink/80">
                {process.steps[id].points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
