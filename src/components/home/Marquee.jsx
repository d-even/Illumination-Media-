import star from '../../assets/brand/star.png'

/**
 * Two crossing ribbons of scrolling text (ivory and red), tilted in opposite directions.
 * Each pauses on hover; static for reduced motion.
 */
export function Marquee({ items, items2 = items, label = 'What we do' }) {
  const ribbons = [
    { list: items, cls: 'bg-ivory text-ink', tilt: '-rotate-[4deg]', dir: 'normal', top: 'top-1/2 -translate-y-1/2' },
    { list: items2, cls: 'bg-ember text-ivory', tilt: 'rotate-[3deg]', dir: 'reverse', top: 'top-1/2 -translate-y-1/2' },
  ]

  const row = (list, hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {list.map((t) => (
        <li key={t} className="flex items-center gap-[clamp(16px,2.2vw,32px)] pr-[clamp(16px,2.2vw,32px)]">
          <span className="font-display text-[clamp(15px,1.7vw,24px)] font-semibold tracking-[0.22em] whitespace-nowrap uppercase">{t}</span>
          <img src={star} alt="" className="size-[clamp(14px,1.4vw,20px)]" />
        </li>
      ))}
    </ul>
  )

  return (
    <section className="relative h-[clamp(190px,22vw,300px)] overflow-hidden" aria-label={label}>
      <p className="sr-only">{[...new Set([...items, ...items2])].join(', ')}</p>
      {ribbons.map((r, i) => (
        <div
          key={i}
          aria-hidden="true"
          className={`marquee absolute -left-[10vw] w-[120vw] ${r.top} ${r.tilt} ${r.cls} py-[clamp(12px,1.4vw,20px)] shadow-[0_18px_40px_-18px_rgb(0_0_0/0.8)] ${i ? 'z-10' : ''}`}
        >
          <div className="marquee-track" style={{ animationDuration: '45s', animationDirection: r.dir }}>
            {row(r.list, false)}
            {row(r.list, true)}
          </div>
        </div>
      ))}
    </section>
  )
}
