import { useEffect, useRef } from 'react'
import { useMusic } from './MusicProvider'

/** Five tiny level bars driven by the live spectrum. */
export function MiniBars() {
  const ref = useRef<HTMLSpanElement>(null)
  const { analyser, playing } = useMusic()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const bars = Array.from(el.children) as HTMLElement[]
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!analyser || !playing || reduced) {
      bars.forEach((b) => (b.style.transform = 'scaleY(0.3)'))
      return
    }
    const data = new Uint8Array(analyser.frequencyBinCount)
    let raf = 0
    const tick = () => {
      analyser.getByteFrequencyData(data)
      bars.forEach((b, i) => {
        const v = data[1 + i * 6] / 255
        b.style.transform = `scaleY(${Math.max(0.2, v).toFixed(3)})`
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [analyser, playing])

  return (
    <span className="minibars" ref={ref} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <i />
    </span>
  )
}
