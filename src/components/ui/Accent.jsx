/**
 * Headline text with one accent phrase: `*...*` marks it (Palatino italic, lime on black, red on ivory).
 * `\n` forces a line break; `breakOn` limits that break to one breakpoint ('phone' = below lg).
 */
export function Accent({ text, breakOn }) {
  if (!text) return null
  const lines = text.split('\n')
  return lines.map((line, i) => (
    <span key={i}>
      {line.split(/(\*[^*]+\*)/).map((part, j) =>
        part.startsWith('*') ? (
          <span key={j} className="accent">
            {part.slice(1, -1)}
          </span>
        ) : (
          part
        ),
      )}
      {i < lines.length - 1 && (breakOn === 'phone' ? <><br className="lg:hidden" /><span className="max-lg:hidden"> </span></> : <br />)}
    </span>
  ))
}
