import { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'
import './BackgroundDesign.css'

// Restrained purple in light mode, brighter in dark mode.
const PALETTE = {
  dark: { dot: '182,154,255', line: '149,101,255', dotAlpha: 0.75, lineAlpha: 0.22, glowAlpha: 0.32 },
  light: { dot: '124,77,255', line: '124,77,255', dotAlpha: 0.4, lineAlpha: 0.13, glowAlpha: 0.14 },
}
const LINK_DISTANCE = 140

export default function BackgroundDesign() {
  const canvasRef = useRef(null)
  const { theme } = useTheme()
  const themeRef = useRef(theme)
  const redrawRef = useRef(null)

  useEffect(() => {
    themeRef.current = theme
    redrawRef.current?.() // repaint the static frame when motion is reduced
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let particles = []
    let frame = 0
    let resizeTimer = 0

    const spawn = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22 + 0.07, // slight drift to the right = gentle flow
      vy: (Math.random() - 0.5) * 0.16,
      r: Math.random() * 1.3 + 0.6,
      glow: Math.random() < 0.07,
      phase: Math.random() * Math.PI * 2,
    })

    function draw(time = 0) {
      const p = PALETTE[themeRef.current]
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          if (dist < LINK_DISTANCE) {
            ctx.strokeStyle = `rgba(${p.line},${p.lineAlpha * (1 - dist / LINK_DISTANCE)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      for (const a of particles) {
        if (a.glow) {
          const pulse = 0.65 + 0.35 * Math.sin(time / 1800 + a.phase)
          const g = ctx.createRadialGradient(a.x, a.y, 0, a.x, a.y, 28)
          g.addColorStop(0, `rgba(${p.dot},${p.glowAlpha * pulse})`)
          g.addColorStop(1, `rgba(${p.dot},0)`)
          ctx.fillStyle = g
          ctx.beginPath()
          ctx.arc(a.x, a.y, 28, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.fillStyle = `rgba(${p.dot},${p.dotAlpha})`
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.glow ? a.r + 0.8 : a.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    function step(time) {
      for (const a of particles) {
        a.x += a.vx
        a.y += a.vy + Math.sin(time / 4000 + a.phase) * 0.04
        if (a.x > width + 10) a.x = -10
        if (a.x < -10) a.x = width + 10
        if (a.y > height + 10) a.y = -10
        if (a.y < -10) a.y = height + 10
      }
      draw(time)
      frame = requestAnimationFrame(step)
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(70, Math.max(24, (width * height) / 22000)))
      particles = Array.from({ length: count }, spawn)
      if (reduceMotion) draw(0)
    }

    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(resize, 150)
    }

    resize()
    redrawRef.current = reduceMotion ? () => draw(0) : null
    if (!reduceMotion) frame = requestAnimationFrame(step)
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      redrawRef.current = null
    }
  }, [])

  return (
    <div className="bg-design" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}
