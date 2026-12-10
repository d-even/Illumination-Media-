import { Link } from 'react-router'
import { ArrowRight } from './Icons'

/**
 * Demo-style pill button. Renders a router <Link> (to), an <a> (href) or a <button>.
 * `ghost` gives the outlined variant.
 */
export function Button({ to, href, ghost = false, arrow = true, className = '', children, ...rest }) {
  const cls = `btn ${ghost ? 'gh' : ''} ${className}`
  const content = (
    <>
      {children}
      {arrow && <ArrowRight size={18} strokeWidth={1.8} />}
    </>
  )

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
  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  )
}
