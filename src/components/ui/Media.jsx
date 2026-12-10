import { ImageIcon, VideoIcon } from './Icons'

/**
 * A photo/video that fills its parent, or the Demo-style dashed placeholder
 * naming exactly what to supply. The parent sets size and ratio (e.g. `.art`).
 */
export function Media({ src, alt = '', label = 'Image placeholder', hint, video = false, poster, loading = 'lazy', className = '' }) {
  if (src && video) {
    return (
      <video
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        aria-label={alt}
      />
    )
  }
  if (src) {
    return <img className={`absolute inset-0 h-full w-full object-cover ${className}`} src={src} alt={alt} loading={loading} decoding="async" />
  }

  const Icon = video ? VideoIcon : ImageIcon
  return (
    <div className="ph" role="img" aria-label={`${label} placeholder${hint ? `: ${hint}` : ''}`}>
      <Icon size={34} strokeWidth={1.4} />
      <b>{label}</b>
      {hint && <small>{hint}</small>}
    </div>
  )
}

/** Optional page-background photo: renders only once a real file is supplied. */
export function Backdrop({ slot, opacity = 'opacity-40' }) {
  if (!slot?.src) return null
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <img src={slot.src} alt="" className={`h-full w-full object-cover ${opacity}`} />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/70 to-ink" />
    </div>
  )
}
