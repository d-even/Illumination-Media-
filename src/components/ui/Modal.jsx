import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { setScrollLocked } from '../../lib/smoothScroll'

/**
 * Accessible modal on the Demo's `.modal` backdrop.
 * Escape or a backdrop click closes it; focus moves in and returns on close.
 */
export function Modal({ label, onClose, className = '', children }) {
  const panel = useRef(null)

  useEffect(() => {
    const previous = document.activeElement
    setScrollLocked(true)
    panel.current?.querySelector('[data-autofocus], button, a, input')?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      setScrollLocked(false)
      previous?.focus?.()
    }
  }, [onClose])

  return createPortal(
    <div className="modal" role="dialog" aria-modal="true" aria-label={label} onClick={onClose} data-lenis-prevent>
      <div ref={panel} className={className} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body,
  )
}

/** Round close button used inside modals. */
export function CloseButton({ onClick, label = 'Close', dark = false, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      data-autofocus
      className={`grid size-11 shrink-0 place-items-center rounded-full border text-2xl leading-none transition-colors hover:border-ember hover:bg-ember hover:text-ivory ${
        dark ? 'border-ink text-ink' : 'border-ivory/40 text-ivory'
      } ${className}`}
    >
      ×
    </button>
  )
}
