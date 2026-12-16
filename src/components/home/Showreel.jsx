import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../lib/motion'
import { Pause, Play } from '../ui/Icons'
import { StillsLoop } from './StillsLoop'

/**
 * Full-screen, edge-to-edge showreel that plays muted in a loop.
 * Without a `video` file, `stills` (a list of photos per panel) loop instead.
 */
export function Showreel({ video, poster, stills }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (playing) el.play().catch(() => setPlaying(false)) // autoplay blocked: show the play button
    else el.pause()
  }, [playing])

  return (
    <section className="relative h-svh w-full overflow-hidden bg-ink-2" aria-label="Showreel">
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
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? 'Pause showreel' : 'Play showreel'}
        className="absolute bottom-6 left-[max(5vw,20px)] grid size-12 place-items-center rounded-full border border-ivory/40 bg-ink/50 backdrop-blur-sm transition-colors hover:border-ember hover:bg-ember"
      >
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>
    </section>
  )
}
