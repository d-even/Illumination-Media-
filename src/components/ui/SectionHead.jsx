import { Accent } from './Accent'

/** Section heading row from the Demo: tag + h2 on the left, lead on the right. */
export function SectionHead({ id, tag, title, lead, tagClass = 'red', className = '', children }) {
  return (
    <div className={`head rv ${className}`}>
      <div>
        {tag && <p className={`tag ${tagClass}`}>{tag}</p>}
        <h2 id={id} className={tag ? 'mt-3.5' : ''}>
          {typeof title === 'string' ? <Accent text={title} /> : title}
        </h2>
      </div>
      {(lead || children) && (
        <p className="lead muted">
          {lead}
          {children}
        </p>
      )}
    </div>
  )
}

/** Hero headline: each line rises out of a mask, staggered. */
export function HeroTitle({ lines, className = '', delay = 0.2 }) {
  return (
    <h1 className={className}>
      {lines.map((line, i) => (
        <span key={line} className="ln">
          <span style={{ animationDelay: `${delay + i * 0.12}s` }}>{line}</span>
        </span>
      ))}
    </h1>
  )
}
