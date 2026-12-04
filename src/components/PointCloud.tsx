import { useEffect, useRef } from 'react'

/**
 * The world as a robot's laser scanner sees it: an endless terrain drawn as
 * points, flown over as you scroll. The pointer steers the camera a little,
 * and a scan pulse sweeps outward every few seconds, lighting the points it
 * passes. Drawn on a 2D canvas with a hand-rolled perspective projection.
 */

// fewer points on small screens, where they are also smaller on screen
const SMALL = typeof window !== 'undefined' && window.innerWidth < 700
const COLS = SMALL ? 110 : 170
const ROWS = SMALL ? 80 : 110
const SPAN_X = 80 // world units across
const DEPTH = 80 // world units deep
const NEAR = 1.2

function height(x: number, z: number) {
  return (
    Math.sin(x * 0.16 + z * 0.05) * 1.6 +
    Math.sin(z * 0.11 - x * 0.07) * 2.2 +
    Math.sin(x * 0.41 + z * 0.29) * 0.45 +
    Math.cos(z * 0.035) * 2.4 +
    Math.abs(x) * 0.09 * (1 + Math.sin(z * 0.06))
  )
}

export function PointCloud() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let W = 0
    let H = 0
    let dpr = 1
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    let ink = '236,235,230'
    const readTheme = () => {
      ink = document.documentElement.dataset.theme === 'light' ? '13,13,13' : '236,235,230'
    }
    readTheme()
    const mo = new MutationObserver(readTheme)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    // pointer steering, eased
    let mx = 0
    let my = 0
    let sx = 0
    let sy = 0
    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / W) * 2 - 1
      my = (e.clientY / H) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('resize', resize)

    const dz = DEPTH / ROWS
    const dx = SPAN_X / COLS
    let raf = 0
    let t0 = performance.now()
    let travel = 0
    let lastScroll = window.scrollY
    let speed = 0
    const BINS = 14
    const bins: number[][] = Array.from({ length: BINS }, () => [])

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - t0) / 1000)
      t0 = now
      const t = now / 1000

      // forward motion: a slow drift plus whatever the scroll adds
      const sc = window.scrollY
      speed += ((sc - lastScroll) * 0.045 - speed) * 0.12
      lastScroll = sc
      travel += (still ? 0 : 0.9 * dt) + speed
      sx += (mx - sx) * 0.04
      sy += (my - sy) * 0.04

      const camZ = travel
      const camX = sx * 5
      const camY = 6.2 + height(camX, camZ + 6) * 0.5 - sy * 1.2
      const f = Math.min(W, H * 1.4) * 0.9
      const horizon = H * ((W < 700 ? 0.78 : 0.5) - sy * 0.03)
      const roll = -sx * 0.05

      ctx.clearRect(0, 0, W, H)
      const fade = Math.max(0.3, 1 - sc / (H * 1.2))
      const pulse = (t * 9) % 60
      const cosR = Math.cos(roll)
      const sinR = Math.sin(roll)

      // points are binned by brightness so each bin is one fillStyle
      for (let b = 0; b < BINS; b++) bins[b].length = 0
      const firstRow = Math.floor(camZ / dz) + 1
      for (let r = 0; r < ROWS; r++) {
        const wz = (firstRow + r) * dz
        const z = wz - camZ
        if (z < NEAR) continue
        const inv = f / z
        const fog = 1 - z / DEPTH
        for (let c = 0; c < COLS; c++) {
          const wx = (c - COLS / 2) * dx + (((firstRow + r) * 0.37) % 1) * dx
          const y = height(wx, wz)
          const x = wx - camX
          let px = x * inv
          let py = (camY - y) * inv
          const rx = px * cosR - py * sinR
          py = px * sinR + py * cosR
          px = rx + W / 2
          py += horizon
          if (px < -4 || px > W + 4 || py < -4 || py > H + 4) continue

          const d = Math.hypot(x, z)
          const ring = Math.abs(d - pulse)
          const lit = ring < 1.6 ? 1 - ring / 1.6 : 0
          const a = Math.min(1, (Math.pow(fog, 1.2) * 0.85 + lit * 0.9 * fog) * fade)
          if (a < 0.03) continue
          const s = Math.max(0.9, 2 * fog + lit * 1.4)
          const bin = bins[Math.min(BINS - 1, Math.floor(a * BINS))]
          bin.push(px, py, s)
        }
      }
      ctx.fillStyle = `rgb(${ink})`
      for (let b = 0; b < BINS; b++) {
        const bin = bins[b]
        if (!bin.length) continue
        ctx.globalAlpha = (b + 0.5) / BINS
        for (let i = 0; i < bin.length; i += 3) ctx.fillRect(bin[i], bin[i + 1], bin[i + 2], bin[i + 2])
      }
      ctx.globalAlpha = 1
      if (!still) raf = requestAnimationFrame(frame)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      t0 = performance.now()
      raf = requestAnimationFrame(frame)
    }
    const onVis = () => (document.hidden ? cancelAnimationFrame(raf) : start())
    document.addEventListener('visibilitychange', onVis)
    const onScrollStill = () => still && requestAnimationFrame(frame)
    if (still) window.addEventListener('scroll', onScrollStill, { passive: true })
    start()

    return () => {
      cancelAnimationFrame(raf)
      mo.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScrollStill)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={ref} className="pointcloud" aria-hidden="true" />
}
