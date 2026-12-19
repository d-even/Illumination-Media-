import { Accent } from '../ui/Accent'
import { Button } from '../ui/Button'

/**
 * Opening screen from the copy guide: identity line (optional), one visible H1, a one-sentence
 * introduction (optional) and two actions. Copy is real text, so it shows before any photo or film loads.
 *   size     'group' (152px at 1440) or 'division' (108px)
 *   light    ivory page (Events, Studio) instead of black
 *   actions  [{ label, to | href | onClick, ghost }]
 *   children shown under the actions (the Media reel)
 */
export function Opening({ identity, headline, breakOn, intro, actions, size = 'division', light = false, background, children }) {
  const headSize =
    size === 'group'
      ? 'text-[clamp(56px,10.56vw,152px)]! leading-[1.02]!'
      : 'text-[clamp(38px,7.5vw,108px)]! leading-[1.03]!'

  return (
    <header className={`relative isolate overflow-hidden ${light ? 'ivy' : ''}`}>
      {background && (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <img src={background} alt="" fetchPriority="high" className="h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/40 to-ink" />
        </div>
      )}
      <div className={`wrap flex flex-col justify-center pt-[clamp(140px,16vw,190px)] pb-[clamp(72px,9vw,120px)] ${children ? '' : 'min-h-[min(860px,100svh)]'}`}>
        {identity && <p className="fade mb-4 font-display text-[clamp(26px,3vw,43px)] leading-[1.15] font-bold tracking-[-0.04em]">{identity}</p>}
        <h1 className={`fade max-w-[1300px] ${headSize}`} style={{ animationDelay: '0.1s' }}>
          <Accent text={headline} breakOn={breakOn} />
        </h1>
        {intro && (
          <p className={`lead intro fade mt-7 ${light ? 'text-stone-dark' : 'text-stone'}`} style={{ animationDelay: '0.2s' }}>
            {intro}
          </p>
        )}
        <div className="actions fade mt-10" style={{ animationDelay: '0.3s' }}>
          {actions.map(({ label, ghost, ...a }) => (
            <Button key={label} ghost={ghost} {...a}>
              {label}
            </Button>
          ))}
        </div>
      </div>
      {children}
    </header>
  )
}
