import type { CSSProperties } from 'react'
import { useEffect } from 'react'
import { links, profile } from '../data/content'
import { playNote, unlockOnFirstGesture } from '../lib/piano'

// C major pentatonic, rising across the name
const NOTES = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84]

function Keys({ word, offset }: { word: string; offset: number }) {
  return (
    <>
      {[...word].map((ch, i) => (
        <span
          key={i}
          className="name-key"
          onPointerEnter={() => playNote(NOTES[(offset + i) % NOTES.length], 0.55)}
          onPointerDown={() => playNote(NOTES[(offset + i) % NOTES.length], 0.8)}
        >
          {ch}
        </span>
      ))}
    </>
  )
}

const at = (ms: number) => ({ ['--d' as string]: `${ms}ms` }) as CSSProperties

/**
 * Opens like a title sequence: letterbox bars part, the still fades up from
 * dark, then the name rises line by line. Everything after is quiet.
 */
export function Hero() {
  const [first, ...rest] = profile.name.split(' ')
  const last = rest.join(' ')
  useEffect(unlockOnFirstGesture, [])
  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="letterbox" aria-hidden="true">
        <span />
        <span />
      </div>

      <div className="hero-copy">
        <h1 className="hero-title" aria-label={profile.name}>
          <span className="line" aria-hidden="true">
            <span style={at(1150)}>
              <Keys word={first} offset={0} />
            </span>
          </span>
          <span className="line" aria-hidden="true">
            <span style={at(1330)}>
              <Keys word={last} offset={first.length} />
            </span>
          </span>
        </h1>
        <p className="note note-name seq" style={at(2400)} aria-hidden="true">
          <span className="hover-only">hover my name, it plays</span>
          <span className="touch-only">tap my name, it plays</span>
        </p>
        <p className="hero-statement seq" style={at(1750)}>
          {profile.statement}
        </p>
        <div className="hero-actions seq" style={at(1950)}>
          <a className="btn" href="#work">
            See the work
          </a>
          <a className="btn btn-soft" href={links.resume} target="_blank" rel="noreferrer">
            Open résumé
          </a>
        </div>
      </div>

      <figure className="hero-still-wrap">
        <div className="hero-still">
          <img
            src={`${import.meta.env.BASE_URL}img/still.jpg`}
            alt="Sparsh, painted in a hand-drawn animation style, in a garden at night"
            width={457}
            height={576}
          />
        </div>
        <figcaption className="note note-still seq" style={at(2600)}>
          that’s me, in a garden that doesn’t exist
        </figcaption>
      </figure>

      <div className="hero-foot seq" style={at(2200)}>
        <p className="byline">
          Written, directed and debugged by <strong>{profile.name}</strong>
        </p>
        <p className="note note-ground" aria-hidden="true">
          the ground, as my robots see it. scroll and we fly
        </p>
        <a className="scroll-cue" href="#work">
          Scroll
          <span aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
