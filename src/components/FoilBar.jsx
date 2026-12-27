import { useState } from 'react'

export default function FoilBar({ flavor, size = 'md', interactive = true }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sheenX: 0 })

  const handleMouseMove = (event) => {
    if (!interactive) return
    const box = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - 0.5
    const y = (event.clientY - box.top) / box.height - 0.5
    setTilt({ rx: -y * 16, ry: x * 18, sheenX: x * 44 })
  }

  const resetTilt = () => setTilt({ rx: 0, ry: 0, sheenX: 0 })

  return (
    <div
      className={`foil-bar foil-bar--${size}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        background: flavor.gradient,
        transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      <div
        className="foil-bar__sheen"
        style={{ transform: `translateX(${tilt.sheenX}px)` }}
      />
      <div className="foil-bar__frame" />

      <div className="foil-bar__header">
        <span className="foil-bar__batch">Cold-Pressed healthy</span>
        <span className="foil-bar__brand">AP-Bar</span>
      </div>

      <div className="foil-bar__center">
        <span className="foil-bar__monogram">{flavor.monogram}</span>
        <span className="foil-bar__name">{flavor.shortName}</span>
        <span className="foil-bar__origin">{flavor.origin}</span>
      </div>

      <div className="foil-bar__footer">
        <strong>{flavor.protein} Protein</strong>
        <span>{flavor.sugar} Sugar</span>
      </div>
    </div>
  )
}
