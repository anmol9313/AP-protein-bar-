import { useEffect, useState } from 'react'
import { CRAFT_CHAPTERS, FLAVORS } from '../data/products'
import { useScrollProgress } from '../Hooks/useScrollProgress'
import FoilBar from './FoilBar'

const CARAMEL_CUBES = [
  { top: '14%', left: '16%', size: 30, dx: -18, dy: -16 },
  { top: '20%', right: '14%', size: 24, dx: 22, dy: -12 },
  { bottom: '18%', left: '13%', size: 26, dx: -22, dy: 16 },
  { bottom: '14%', right: '18%', size: 32, dx: 18, dy: 20 },
]

export default function CraftSection({ sectionRef }) {
  const progress = useScrollProgress(sectionRef)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  const scrollIndex = Math.min(3, Math.floor(progress * 4))
  const chapterIndex = selectedIndex !== null ? selectedIndex : scrollIndex
  const chapter = CRAFT_CHAPTERS[chapterIndex]

  useEffect(() => {
    setSelectedIndex(null)
  }, [scrollIndex])

  const jumpToChapter = (idx) => {
    setSelectedIndex(idx)
    const el = sectionRef.current
    if (!el) return

    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight)
    if (scrollable > 0) {
      window.scrollTo({
        top: el.offsetTop + (idx / 3.6) * scrollable,
        behavior: 'smooth',
      })
    }
  }

  const handleMouseMove = (event) => {
    const box = event.currentTarget.getBoundingClientRect()
    setMouse({
      x: (event.clientX - box.left) / box.width - 0.5,
      y: (event.clientY - box.top) / box.height - 0.5,
    })
  }

  return (
    <section id="craft" ref={sectionRef} className="craft">
      <div className="craft__sticky" onMouseMove={handleMouseMove}>
        <div className="craft__grid">
          <div>
            <span className="eyebrow eyebrow--light">Inside The Craft Studio</span>

            <div className="craft__tabs">
              {CRAFT_CHAPTERS.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  className={`craft__tab ${idx === chapterIndex ? 'is-active' : ''}`}
                  onClick={() => jumpToChapter(idx)}
                >
                  {item.num} • {item.label}
                </button>
              ))}
            </div>

            <p className="craft__chapter-num">Chapter {chapter.num} / 04</p>
            <h2 className="heading heading--light">{chapter.title}</h2>
            <p className="craft__body">{chapter.body}</p>

            <div className="craft__metrics">
              {chapter.metrics.map((metric) => (
                <div key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="craft__stage">
            <div
              className="craft__halo"
              style={{
                transform: `scale(${1 + chapterIndex * 0.06}) translate(${mouse.x * 22}px, ${mouse.y * 22}px)`,
              }}
            />
            <div
              className="craft__ring"
              style={{ transform: `rotate(${chapterIndex * 28}deg)` }}
            />

            {CARAMEL_CUBES.map((cube, i) => (
              <div
                key={i}
                className="craft__cube"
                style={{
                  width: cube.size,
                  height: cube.size,
                  top: cube.top,
                  bottom: cube.bottom,
                  left: cube.left,
                  right: cube.right,
                  transform: `translate(${cube.dx * (chapterIndex + 1) * 0.35 - mouse.x * 26}px, ${cube.dy * (chapterIndex + 1) * 0.35 - mouse.y * 26}px) rotate(${20 + chapterIndex * 28 + i * 20}deg)`,
                }}
              />
            ))}

            <div
              className="craft__bar-wrap"
              style={{
                transform: `rotateY(${-10 + chapterIndex * 7 + mouse.x * 22}deg) rotateX(${5 - chapterIndex * 3 - mouse.y * 16}deg)`,
              }}
            >
              <FoilBar flavor={FLAVORS[0]} size="lg" interactive={false} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
