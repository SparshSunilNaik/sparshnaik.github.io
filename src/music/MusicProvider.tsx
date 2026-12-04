import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'

export type Track = {
  title: string
  artist?: string
  src: string
  note?: string
}

type MusicState = {
  tracks: Track[]
  loaded: boolean
  index: number
  playing: boolean
  time: number
  duration: number
  volume: number
  error: string | null
  analyser: AnalyserNode | null
  play: (i?: number) => void
  pause: () => void
  toggle: () => void
  next: () => void
  prev: () => void
  seek: (seconds: number) => void
  setVolume: (v: number) => void
}

const Ctx = createContext<MusicState | null>(null)

export function useMusic() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useMusic must be used inside MusicProvider')
  return v
}

const base = import.meta.env.BASE_URL

export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const graphRef = useRef<{ ctx: AudioContext; analyser: AnalyserNode } | null>(null)
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null)
  const [tracks, setTracks] = useState<Track[]>([])
  const [loaded, setLoaded] = useState(false)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVol] = useState(0.8)
  const [error, setError] = useState<string | null>(null)

  // Load the playlist manifest
  useEffect(() => {
    let alive = true
    fetch(`${base}music/playlist.json`, { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : []))
      .then((list: Track[]) => {
        if (!alive) return
        const clean = Array.isArray(list)
          ? list
              .filter((t) => t && typeof t.src === 'string' && t.src)
              .map((t) => ({
                ...t,
                src: /^https?:|^\//.test(t.src) ? t.src : `${base}music/${t.src}`,
              }))
          : []
        setTracks(clean)
      })
      .catch(() => alive && setTracks([]))
      .finally(() => alive && setLoaded(true))
    return () => {
      alive = false
    }
  }, [])

  // One audio element for the whole site
  useEffect(() => {
    const a = new Audio()
    a.preload = 'metadata'
    a.volume = 0.8
    audioRef.current = a
    const onTime = () => setTime(a.currentTime)
    const onMeta = () => setDuration(Number.isFinite(a.duration) ? a.duration : 0)
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onErr = () => {
      setPlaying(false)
      setError('This track could not be loaded. Check the file name in playlist.json.')
    }
    a.addEventListener('timeupdate', onTime)
    a.addEventListener('loadedmetadata', onMeta)
    a.addEventListener('durationchange', onMeta)
    a.addEventListener('play', onPlay)
    a.addEventListener('pause', onPause)
    a.addEventListener('error', onErr)
    return () => {
      a.pause()
      a.removeEventListener('timeupdate', onTime)
      a.removeEventListener('loadedmetadata', onMeta)
      a.removeEventListener('durationchange', onMeta)
      a.removeEventListener('play', onPlay)
      a.removeEventListener('pause', onPause)
      a.removeEventListener('error', onErr)
      graphRef.current?.ctx.close()
    }
  }, [])

  const ensureGraph = useCallback(() => {
    const a = audioRef.current
    if (!a || graphRef.current) {
      graphRef.current?.ctx.resume()
      return
    }
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new AC()
      const src = ctx.createMediaElementSource(a)
      const an = ctx.createAnalyser()
      an.fftSize = 256
      an.smoothingTimeConstant = 0.78
      src.connect(an)
      an.connect(ctx.destination)
      graphRef.current = { ctx, analyser: an }
      setAnalyser(an)
    } catch {
      // Visualiser is optional; audio still plays without it.
    }
  }, [])

  const load = useCallback(
    (i: number) => {
      const a = audioRef.current
      const t = tracks[i]
      if (!a || !t) return
      if (a.src !== new URL(t.src, window.location.href).href) {
        a.src = t.src
        setTime(0)
        setDuration(0)
      }
    },
    [tracks],
  )

  const play = useCallback(
    (i?: number) => {
      const a = audioRef.current
      if (!a || tracks.length === 0) return
      const target = i ?? index
      setIndex(target)
      setError(null)
      load(target)
      ensureGraph()
      a.play().catch(() => setPlaying(false))
    },
    [tracks, index, load, ensureGraph],
  )

  const pause = useCallback(() => audioRef.current?.pause(), [])
  const toggle = useCallback(() => (playing ? pause() : play()), [playing, pause, play])

  const next = useCallback(() => {
    if (!tracks.length) return
    play((index + 1) % tracks.length)
  }, [tracks.length, index, play])

  const prev = useCallback(() => {
    const a = audioRef.current
    if (!tracks.length || !a) return
    if (a.currentTime > 3) {
      a.currentTime = 0
      return
    }
    play((index - 1 + tracks.length) % tracks.length)
  }, [tracks.length, index, play])

  const seek = useCallback((s: number) => {
    const a = audioRef.current
    if (a && Number.isFinite(s)) a.currentTime = s
  }, [])

  const setVolume = useCallback((v: number) => {
    const a = audioRef.current
    if (a) a.volume = v
    setVol(v)
  }, [])

  // Show the first track's length before anyone presses play
  useEffect(() => {
    const a = audioRef.current
    if (a && tracks.length && !a.src) a.src = tracks[0].src
  }, [tracks])

  // Auto-advance
  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    const onEnd = () => next()
    a.addEventListener('ended', onEnd)
    return () => a.removeEventListener('ended', onEnd)
  }, [next])

  // Lock-screen / media keys
  useEffect(() => {
    if (!('mediaSession' in navigator)) return
    const t = tracks[index]
    if (t) navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist ?? "Sparsh Naik" })
    navigator.mediaSession.setActionHandler('play', () => play())
    navigator.mediaSession.setActionHandler('pause', pause)
    navigator.mediaSession.setActionHandler('nexttrack', next)
    navigator.mediaSession.setActionHandler('previoustrack', prev)
  }, [tracks, index, play, pause, next, prev])

  const value = useMemo<MusicState>(
    () => ({
      tracks,
      loaded,
      index,
      playing,
      time,
      duration,
      volume,
      error,
      analyser,
      play,
      pause,
      toggle,
      next,
      prev,
      seek,
      setVolume,
    }),
    [tracks, loaded, index, playing, time, duration, volume, error, analyser, play, pause, toggle, next, prev, seek, setVolume],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const fmt = (s: number) => {
  if (!Number.isFinite(s) || s < 0) s = 0
  const m = Math.floor(s / 60)
  const r = Math.floor(s % 60)
  return `${m}:${r.toString().padStart(2, '0')}`
}
