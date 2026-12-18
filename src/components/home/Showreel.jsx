import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../lib/motion'
import { StillsLoop } from './StillsLoop'

/**
 * Edge-to-edge showreel that plays muted in a loop (full screen unless `className` sets a height).
 * Without a `video` file, `stills` (a list of photos per panel) loop instead.
 */
export function Showreel({ video, poster, stills, className = 'h-svh' }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (playing) el.play().catch(() => setPlaying(false)) // autoplay blocked: show the play button
    else el.pause()
  }, [playing])

  return (
    <section className={`relative w-full overflow-hidden bg-ink-2 ${className}`} aria-label="Showreel">
      {video ? (
        <video ref={ref} src={video} poster={poster?.src} muted loop playsInline className="h-full w-full object-cover" />
      ) : (
        <div className="grid h-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
          {stills.map((images, i) => (
            <div key={i} className={`relative overflow-hidden ${['', 'max-sm:hidden', 'max-lg:hidden'][i]}`}>
              <StillsLoop images={images} playing={playing} delay={i * 900} />
            </div>
          ))}
        </div>
      )}
      {/* Keeps the navbar readable over bright footage */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-ink/85 to-transparent" />

    </section>
  )
}
