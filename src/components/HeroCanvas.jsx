import { useEffect, useRef } from 'react'
import { FLAVORS } from '../data/products'
import { useScrollProgress } from '../Hooks/useScrollProgress'

function clamp(value) {
  return Math.min(1, Math.max(0, value))
}

function smoothStep(t) {
  return t * t * (3 - 2 * t)
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

export default function HeroCanvas({ onSkip }) {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const progress = useScrollProgress(sectionRef)
  const progressRef = useRef(0)
  progressRef.current = progress

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let animId = 0
    let smoothProgress = 0
    let tick = 0

    const ingredients = Array.from({ length: 26 }, (_, i) => ({
      angle: (i / 26) * Math.PI * 2,
      radius: 130 + (i % 5) * 42,
      speed: 0.004 + (i % 4) * 0.0014,
      size: 7 + (i % 4) * 5,
      type: i % 4,
      yOffset: ((i % 7) - 3) * 24,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const render = () => {
      tick += 1
      smoothProgress += (progressRef.current - smoothProgress) * 0.14

      const p = smoothProgress
      const w = window.innerWidth
      const h = window.innerHeight
      const cx = w / 2
      const cy = h / 2

      // Warm studio backdrop (never dead flat black)
      const bg = ctx.createRadialGradient(cx, cy * 0.85, 20, cx, cy, Math.max(w, h) * 0.85)
      bg.addColorStop(0, '#3a291c')
      bg.addColorStop(0.45, '#1f1611')
      bg.addColorStop(1, '#120e0b')
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)

      // Subtle studio halo ring
      ctx.strokeStyle = 'rgba(224, 191, 134, 0.11)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(cx, cy, Math.min(w, h) * 0.35, 0, Math.PI * 2)
      ctx.stroke()

      const pressIn = smoothStep(clamp((p - 0.25) / 0.25))
      const pressOut = smoothStep(clamp((p - 0.52) / 0.16))
      const barFan = smoothStep(clamp((p - 0.54) / 0.28))
      const curtain = smoothStep(clamp((p - 0.82) / 0.18))

      // Phase 1: Orbiting ingredients pulled toward the center mold
      const ingredientAlpha = 1 - smoothStep(clamp((p - 0.52) / 0.14))
      if (ingredientAlpha > 0.01) {
        const compression = 1 - pressIn * 0.72
        ctx.save()
        ctx.globalAlpha = ingredientAlpha

        ingredients.forEach((item, idx) => {
          const angle = item.angle + tick * item.speed + p * 4
          const rx = item.radius * compression * (w < 640 ? 0.65 : 1)
          const ry = (item.radius * 0.45 + Math.abs(item.yOffset)) * compression
          const x = cx + Math.cos(angle) * rx
          const y = cy + Math.sin(angle) * ry + item.yOffset * (1 - pressIn)
          const size = item.size * (0.75 + 0.3 * Math.sin(angle))

          ctx.save()
          ctx.translate(x, y)
          ctx.rotate(angle + idx)

          if (item.type === 0) {
            ctx.fillStyle = '#d38a3b'
            drawRoundedRect(ctx, -size, -size, size * 2, size * 2, 4)
            ctx.fill()
          } else if (item.type === 1) {
            ctx.fillStyle = '#3b2419'
            ctx.beginPath()
            ctx.ellipse(0, 0, size * 1.15, size * 0.7, 0, 0, Math.PI * 2)
            ctx.fill()
          } else if (item.type === 2) {
            ctx.fillStyle = 'rgba(255, 249, 238, 0.85)'
            ctx.fillRect(-size * 0.45, -size * 0.45, size * 0.9, size * 0.9)
          } else {
            ctx.fillStyle = '#9e6738'
            ctx.beginPath()
            ctx.arc(0, 0, size * 0.8, 0, Math.PI * 2)
            ctx.fill()
          }

          ctx.restore()
        })

        ctx.restore()
      }

      // Phase 2: Champagne-brass 4°C cold-press plates
      const pressVisible = pressIn * (1 - pressOut)
      if (pressVisible > 0.01) {
        const plateW = Math.min(440, w * 0.76)
        const plateH = 52
        const travel = (1 - pressIn) * 185 + pressOut * 200

        ctx.save()
        ctx.globalAlpha = Math.min(1, pressVisible * 1.35)

        const drawPlate = (yPos) => {
          const grad = ctx.createLinearGradient(cx - plateW / 2, yPos, cx + plateW / 2, yPos + plateH)
          grad.addColorStop(0, '#7d5d33')
          grad.addColorStop(0.3, '#e8cda0')
          grad.addColorStop(0.55, '#b68c4c')
          grad.addColorStop(0.8, '#f0d7ac')
          grad.addColorStop(1, '#6f502a')

          ctx.fillStyle = grad
          drawRoundedRect(ctx, cx - plateW / 2, yPos, plateW, plateH, 10)
          ctx.fill()

          ctx.fillStyle = 'rgba(30, 20, 12, 0.72)'
          ctx.font = '600 10px "Plus Jakarta Sans", sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText('AP-Bar  •  4°C COLD-PRESS MOLD', cx, yPos + 30)
        }

        drawPlate(cy - plateH - 16 - travel)
        drawPlate(cy + 16 + travel)
        ctx.restore()
      }

      // Phase 3: Five matte-foil bars fanning out
      if (barFan > 0.01) {
        const barW = w < 640 ? 92 : 136
        const barH = w < 640 ? 170 : 246
        const spreadX = w < 640 ? 54 : 110

        FLAVORS.forEach((flavor, idx) => {
          const offset = idx - 2
          const scale = (1 - Math.abs(offset) * 0.07) * (0.76 + 0.24 * barFan)

          ctx.save()
          ctx.globalAlpha = Math.min(1, barFan * 1.4)
          ctx.translate(
            cx + offset * spreadX * barFan,
            cy + 16 + Math.abs(offset) * 18 * barFan + (1 - barFan) * 65
          )
          ctx.rotate(offset * 0.14 * barFan)
          ctx.scale(scale, scale)

          ctx.shadowColor = 'rgba(0, 0, 0, 0.5)'
          ctx.shadowBlur = 28
          ctx.shadowOffsetY = 16

          const grad = ctx.createLinearGradient(-barW / 2, -barH / 2, barW / 2, barH / 2)
          grad.addColorStop(0, flavor.heroColors[0])
          grad.addColorStop(1, flavor.heroColors[1])
          ctx.fillStyle = grad
          drawRoundedRect(ctx, -barW / 2, -barH / 2, barW, barH, 12)
          ctx.fill()

          ctx.shadowColor = 'transparent'
          ctx.strokeStyle = 'rgba(235, 209, 159, 0.45)'
          drawRoundedRect(ctx, -barW / 2 + 9, -barH / 2 + 12, barW - 18, barH - 24, 6)
          ctx.stroke()

          ctx.fillStyle = '#f3d8a7'
          ctx.textAlign = 'center'
          ctx.font = `600 ${w < 640 ? 15 : 21}px "Cormorant Garamond", Georgia, serif`
          ctx.fillText('AP-Bar', 0, -barH * 0.14)

          ctx.fillStyle = 'rgba(255, 248, 238, 0.88)'
          ctx.font = `600 ${w < 640 ? 7.5 : 9}px "Plus Jakarta Sans", sans-serif`
          ctx.fillText(flavor.shortName.toUpperCase(), 0, barH * 0.1)

          ctx.fillStyle = 'rgba(235, 209, 159, 0.8)'
          ctx.fillText(`${flavor.protein} PROTEIN • ${flavor.sugar} SUGAR`, 0, barH * 0.34)
          ctx.restore()
        })
      }

      // Phase 4: Warm alabaster reveal curtain into FlavorCarousel
      if (curtain > 0.005) {
        const curtainHeight = h * curtain * 1.15
        const cg = ctx.createLinearGradient(0, h - curtainHeight, 0, h)
        cg.addColorStop(0, 'rgba(246, 238, 228, 0)')
        cg.addColorStop(0.28, 'rgba(246, 238, 228, 0.92)')
        cg.addColorStop(1, '#f6eee4')
        ctx.fillStyle = cg
        ctx.fillRect(0, h - curtainHeight, w, curtainHeight + 2)
      }

      animId = requestAnimationFrame(render)
    }

    render()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const phaseLabel =
    progress < 0.28
      ? '01 • Raw Ingredients'
      : progress < 0.56
        ? '02 • 4°C Brass Press'
        : progress < 0.82
          ? '03 • Satin Foil Reveal'
          : '04 • Entering healthy'

  return (
    <section id="top" ref={sectionRef} className="hero">
      <div className="hero__sticky">
        <canvas ref={canvasRef} className="hero__canvas" />

        <div
          className="hero__copy"
          style={{
            opacity: Math.max(0, 1 - progress * 2.5),
            transform: `translateY(${-progress * 55}px)`,
          }}
        >
          <span className="hero__kicker">Cold-Pressed at 4°C • Small Batches</span>
          <h1 className="hero__title">
            Protein, Elevated to <em>Patisserie.</em>
          </h1>
          <p className="hero__subtitle">
            22g native grass-fed protein folded with Belgian cacao, Normandy
            caramel, and zero seed oils. Scroll to press the batch.
          </p>
        </div>

        <div className="hero__controls">
          <div className="hero__phase">
            <span>{phaseLabel}</span>
            <div className="hero__track">
              <div
                className="hero__fill"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>
          </div>

          <button type="button" className="hero__skip" onClick={onSkip}>
            Skip Intro ↓
          </button>
        </div>
      </div>
    </section>
  )
}
