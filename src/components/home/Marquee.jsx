import star from '../../assets/brand/star.png'

/** Endless strip of what we do. Pauses on hover; static for reduced motion. */
export function Marquee({ items }) {
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-[clamp(20px,3vw,44px)] pr-[clamp(20px,3vw,44px)]">
          <span className="font-display text-[clamp(28px,4vw,56px)] font-semibold tracking-[-0.03em] whitespace-nowrap">{t}</span>
          <img src={star} alt="" className="size-[clamp(22px,2.4vw,34px)]" />
        </li>
      ))}
    </ul>
  )
  return (
    <section className="marquee overflow-hidden border-y border-ivory/10 py-7" aria-label="What we do">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </section>
  )
}
