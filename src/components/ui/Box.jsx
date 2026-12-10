import { Link } from 'react-router'
import arc from '../../assets/brand/arc.png'
import ring from '../../assets/brand/glow-ring.png'
import signature from '../../assets/brand/signature-line.png'
import star from '../../assets/brand/star.png'
import { ArrowRight } from './Icons'

/**
 * The signature card (`.bx` from the Demo). On hover a red light follows the pointer,
 * and the brand arc, star and signature line animate in.
 *
 * Renders a router <Link> (to), an <a> (href), a <button> (onClick) or a <div>.
 * Turn flourishes on/off with `arc`, `star`, `sig`, `ring`; `go` adds the arrow circle.
 */
export function Box({ to, href, onClick, arc: showArc = true, star: showStar = false, sig = true, ring: showRing = false, go = false, className = '', children, ...rest }) {
  const content = (
    <>
      {showArc && <img className="arc" src={arc} alt="" aria-hidden="true" />}
      {showStar && <img className="star" src={star} alt="" aria-hidden="true" />}
      {showRing && <img className="bx-ring" src={ring} alt="" aria-hidden="true" />}
      {children}
      {go && <GoArrow />}
      {sig && <img className="sig" src={signature} alt="" aria-hidden="true" />}
    </>
  )
  const cls = `bx ${className}`

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {content}
      </a>
    )
  }
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={cls} {...rest}>
        {content}
      </button>
    )
  }
  return (
    <div className={cls} {...rest}>
      {content}
    </div>
  )
}

/** Circle with an arrow that rotates and fills red when its card is hovered. */
export function GoArrow({ className = '', size = 18 }) {
  return (
    <span className={`go ${className}`} aria-hidden="true">
      <ArrowRight size={size} strokeWidth={2} />
    </span>
  )
}
