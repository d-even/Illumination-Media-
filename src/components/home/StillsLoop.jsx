import { useEffect, useState } from 'react'

/** Photos that cross-fade in a loop, filling the parent. Stands in wherever a video has not been supplied yet. */
export function StillsLoop({ images, playing = true, interval = 4200, delay = 0 }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!playing || images.length < 2) return
    let timer
    const start = setTimeout(() => {
      timer = setInterval(() => setCurrent((i) => (i + 1) % images.length), interval)
    }, delay)
    return () => {
      clearTimeout(start)
      clearInterval(timer)
    }
  }, [images.length, playing, interval, delay])

  return images.map((im, i) => (
    <img
      key={im.src}
      src={im.src}
      alt={im.alt}
      className={`absolute inset-0 h-full w-full object-cover transition-[opacity,scale] duration-[1400ms,6000ms] ease-out ${
        i === current ? 'scale-105 opacity-100' : 'scale-100 opacity-0'
      }`}
    />
  ))
}
