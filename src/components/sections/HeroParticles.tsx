'use client'
import { useEffect, useRef } from 'react'

export default function HeroParticles() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let W = canvas.width  = window.innerWidth
    let H = canvas.height = window.innerHeight

    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight }
    window.addEventListener('resize', onResize)

    const particles: { x:number; y:number; r:number; vx:number; vy:number; alpha:number; color:string }[] = []
    const colors = ['#26FFA0','#9B76E3','#6F41C2','#ffffff']

    for (let i = 0; i < 70; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 2.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -Math.random() * 0.6 - 0.2,
        alpha: Math.random(),
        color: colors[Math.floor(Math.random() * colors.length)],
      })
    }

    let raf: number
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy
        p.alpha += 0.005
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; p.alpha = 0 }
        ctx.save()
        ctx.globalAlpha = Math.min(p.alpha, 0.7) * Math.abs(Math.sin(p.alpha * 2))
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()
        ctx.restore()
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { window.removeEventListener('resize', onResize); cancelAnimationFrame(raf) }
  }, [])

  return <canvas ref={ref} className="absolute inset-0 pointer-events-none z-0" />
}
