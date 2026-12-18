import { assets } from '../../data/assets'
import { StillsLoop } from '../home/StillsLoop'
import { Media } from '../ui/Media'

const pics = assets.media.capabilities

/**
 * Editorial bento: a staggered grid of photos, a moving tile and text blocks (with an optional heading).
 * `intro` renders above the grid, inside the same section.
 * Clicking a tile opens the enquiry for that capability.
 */
export function CapabilitiesBento({ tag, title, lead, items, onPick, intro }) {
  const { strategy, content, art, social, paid, analytics } = items

  return (
    <section id="capabilities" className="ivy sec" {...(title ? { 'aria-labelledby': 'capabilities-title' } : { 'aria-label': tag || 'What we do' })}>
      {intro && <div className="wrap mb-[clamp(56px,7vw,110px)]">{intro}</div>}
      <div className="mx-auto grid max-w-[1480px] gap-5 px-[max(3vw,20px)] sm:grid-cols-2 lg:grid-cols-[1.1fr_1.35fr_0.85fr_1fr]">
        <div className="flex flex-col gap-8 max-lg:order-2">
          <PhotoTile item={content} image={pics.content} ratio="aspect-[4/5]!" onPick={onPick} />
          <TextTile item={strategy} className="bg-ink text-ivory" onPick={onPick} />
        </div>

        <div className="flex flex-col gap-6 max-lg:order-1 sm:max-lg:col-span-2">
          {(tag || title || lead) && (
            <div className="rv">
              {tag && <p className="tag red">{tag}</p>}
              {lead && <p className="lead mt-4 text-stone-dark">{lead}</p>}
              {title && (
                <h2 id="capabilities-title" className="mt-3 text-[clamp(44px,5vw,84px)]! leading-[0.92]! tracking-[-0.05em]! uppercase">
                  {title}
                </h2>
              )}
            </div>
          )}
          {/* Big photo with the red block set into its corner */}
          <button type="button" onClick={() => onPick(art)} className="group art rv block w-full flex-1 text-left sm:max-lg:aspect-[16/10]! lg:aspect-auto! lg:min-h-[560px]" aria-label={`Enquire about ${art.t}`}>
            <Media {...pics.art} className="transition-transform duration-1000 group-hover:scale-105" />
            <span className="absolute right-0 bottom-0 flex min-h-[46%] w-[66%] flex-col justify-between gap-5 bg-ember p-5 text-ivory sm:max-lg:w-[44%]">
              <Caption item={art} className="text-ivory" />
              <span className="font-mono text-[13px] leading-relaxed">{art.d}</span>
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-8 max-lg:order-3 lg:pt-28">
          <div className="art rv" role="img" aria-label="Moving stills from the Alchemy campaign">
            {pics.video ? <Media src={pics.video} video alt="Campaign film" /> : <StillsLoop images={pics.videoStills} interval={3200} />}
          </div>
          <PhotoTile item={social} image={pics.social} ratio="aspect-[4/5]!" onPick={onPick} />
        </div>

        <div className="flex flex-col gap-8 max-lg:order-4 sm:max-lg:col-span-2 sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:gap-5">
          <PhotoTile item={paid} image={pics.paid} ratio="aspect-[4/5]!" onPick={onPick} />
          <TextTile item={analytics} className="bg-stone" onPick={onPick} />
        </div>
      </div>
    </section>
  )
}

/** Small typewriter-style label: "MAKE" over the capability name. */
function Caption({ item, className = '' }) {
  return (
    <span className={`block font-mono ${className}`}>
      <span className="block text-[11px] tracking-[0.12em] uppercase opacity-80">{item.k}</span>
      <span className="mt-1 block text-[15px] leading-snug font-bold">{item.t}</span>
    </span>
  )
}

function PhotoTile({ item, image, ratio, onPick }) {
  return (
    <button type="button" onClick={() => onPick(item)} className="group rv block w-full text-left" aria-label={`Enquire about ${item.t}`}>
      <span className={`art block ${ratio}`}>
        <Media {...image} className="transition-transform duration-1000 group-hover:scale-105" />
      </span>
      <Caption item={item} className="mt-3 transition-colors group-hover:text-ember" />
      <span className="muted mt-1.5 block text-[15px] leading-relaxed">{item.d}</span>
    </button>
  )
}

function TextTile({ item, className, onPick }) {
  return (
    <button
      type="button"
      onClick={() => onPick(item)}
      className={`rv flex min-h-[230px] w-full flex-1 flex-col justify-between gap-8 rounded-[14px] p-6 text-left hover:bg-ember hover:text-ivory ${className}`}
      aria-label={`Enquire about ${item.t}`}
    >
      <Caption item={item} />
      <span>
        {item.stat && (
          <span className="mb-4 block">
            <span className="block font-display text-[clamp(44px,4.4vw,68px)] leading-none font-bold tracking-[-0.05em]">{item.stat.n}</span>
            <span className="mt-1 block font-mono text-[12px]">{item.stat.t}</span>
          </span>
        )}
        <span className="block text-[15px] leading-relaxed">{item.d}</span>
      </span>
    </button>
  )
}
