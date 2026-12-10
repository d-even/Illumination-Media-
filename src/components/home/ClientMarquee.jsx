import { clientLogos } from '../../data/assets'
import { SectionHead } from '../ui/SectionHead'

/** Two rows of client logos scrolling in opposite directions. Pauses on hover. */
export function ClientMarquee({ tag, title, lead, logos = clientLogos }) {
  const half = Math.ceil(logos.length / 2)
  const rows = [logos.slice(0, half), logos.slice(half)]

  const strip = (list, hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {list.map((src) => (
        <li key={src} className="flex h-[clamp(44px,5vw,64px)] shrink-0 items-center px-[clamp(20px,3vw,44px)]">
          <img src={src} alt="" loading="lazy" className="h-full w-auto max-w-[180px] object-contain opacity-70 transition-opacity duration-300 hover:opacity-100" />
        </li>
      ))}
    </ul>
  )

  return (
    <section className="sec" aria-labelledby="clients-title">
      <div className="wrap">
        <SectionHead id="clients-title" tag={tag} title={title} lead={lead} tagClass="" />
      </div>
      <p className="sr-only">Clients include Bombay House, Facette, Space Manager, Alchemy, Studio Lumen, St Regis, Daikin, Filmfare and more.</p>
      <div className="flex flex-col gap-6 border-y border-ivory/10 py-8">
        {rows.map((list, r) => (
          <div key={r} className="marquee overflow-hidden">
            <div className="marquee-track" style={{ animationDuration: '70s', animationDirection: r ? 'reverse' : 'normal' }}>
              {strip(list, false)}
              {strip(list, true)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
