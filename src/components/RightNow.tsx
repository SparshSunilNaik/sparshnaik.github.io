import { useMusic } from '../music/MusicProvider'
import { MiniBars } from '../music/Visualizers'
import { Avatar } from './Avatar'
import { Pause, Play } from './Icons'
import { journey, papers, sideProjects } from '../data/content'

/** "Right now", as a cinema marquee with a border of chasing bulbs. */
export function RightNow() {
  const m = useMusic()
  const current = journey.find((j) => j.current)
  const building = sideProjects.filter((p) => p.status === 'In progress')
  const writing = papers.find((p) => p.status === 'In preparation')
  const track = m.tracks[m.index]

  return (
    <section id="now" className="section" aria-labelledby="now-title">
      <div className="marquee">
        <div className="marquee-inner">
          <h2 id="now-title" className="marquee-title">
            Now showing
          </h2>
          <div className="marquee-body">
            <Avatar size={124} />
            <dl className="marquee-rows">
              <div>
                <dt>Working at</dt>
                <dd>
                  {current?.where}
                  <span>{current?.what}</span>
                </dd>
              </div>
              <div>
                <dt>Building</dt>
                <dd>
                  {building.map((b) => b.title).join(' and ')}
                  <span>{building.map((b) => b.line.split(',')[0]).join(' / ')}</span>
                </dd>
              </div>
              <div>
                <dt>Writing</dt>
                <dd>
                  A paper
                  <span>{writing?.title.split(' with ')[0]}</span>
                </dd>
              </div>
              {track && (
                <div className="marquee-play">
                  <dt>On repeat</dt>
                  <dd>
                    <button className="marquee-btn" onClick={m.toggle} aria-label={m.playing ? 'Pause' : 'Play'}>
                      {m.playing ? <Pause width={18} height={18} /> : <Play width={18} height={18} />}
                    </button>
                    {track.title}
                    <MiniBars />
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
