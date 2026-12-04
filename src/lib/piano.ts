/**
 * A tiny synthesised piano: a few harmonics with a fast attack and a long,
 * soft decay. Browsers only allow sound after the visitor has interacted
 * with the page, so the first note may be silent until a click or tap.
 */
let ctx: AudioContext | null = null
let out: GainNode | null = null

function audio() {
  if (!ctx) {
    ctx = new AudioContext()
    const comp = ctx.createDynamicsCompressor()
    out = ctx.createGain()
    out.gain.value = 0.32
    out.connect(comp).connect(ctx.destination)
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return { ctx, out: out! }
}

export const midiToHz = (m: number) => 440 * Math.pow(2, (m - 69) / 12)

export function playNote(midi: number, velocity = 0.8) {
  try {
    const { ctx, out } = audio()
    if (ctx.state !== 'running') return
    const t = ctx.currentTime
    const f = midiToHz(midi)
    const note = ctx.createGain()
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(Math.min(9000, f * 9), t)
    filter.frequency.exponentialRampToValueAtTime(Math.max(400, f * 2), t + 1.4)
    note.connect(filter).connect(out)
    const decay = 2.6 - Math.min(1.6, (midi - 48) / 30)
    note.gain.setValueAtTime(0.0001, t)
    note.gain.exponentialRampToValueAtTime(velocity * 0.5, t + 0.006)
    note.gain.exponentialRampToValueAtTime(velocity * 0.18, t + 0.25)
    note.gain.exponentialRampToValueAtTime(0.0001, t + decay)
    const partials: [number, number, OscillatorType][] = [
      [1, 1, 'triangle'],
      [2, 0.35, 'sine'],
      [3, 0.12, 'sine'],
      [4.01, 0.05, 'sine'],
    ]
    for (const [mult, amp, type] of partials) {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.type = type
      o.frequency.value = f * mult
      o.detune.value = (Math.random() - 0.5) * 4
      g.gain.value = amp
      o.connect(g).connect(note)
      o.start(t)
      o.stop(t + decay + 0.05)
    }
  } catch {
    /* sound is a nicety */
  }
}

/** Unlock audio on the first real interaction anywhere on the page. */
export function unlockOnFirstGesture() {
  const go = () => {
    audio()
    window.removeEventListener('pointerdown', go)
    window.removeEventListener('keydown', go)
  }
  window.addEventListener('pointerdown', go, { once: true })
  window.addEventListener('keydown', go, { once: true })
}
