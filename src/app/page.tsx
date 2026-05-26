'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import dynamic from 'next/dynamic'

const HeroParticles = dynamic(() => import('@/components/sections/HeroParticles'), { ssr: false })
const HeroCursor = dynamic(() => import('@/components/sections/HeroCursor'), { ssr: false })

const photos = [
  { src: '/images/slide4.jpeg', rot: '-3deg', delay: '0.8s', label: 'eNNOVATORS 2nd Runner-Up' },
  { src: '/images/tasnia.jpeg', rot: '0deg', delay: '1.0s', label: 'Tasnia Nafs · IUT EEE' },
  { src: '/images/slide2.jpg', rot: '2deg', delay: '1.2s', label: 'IEEE RAS Vice Chair' },
  { src: '/images/slide3.jpg', rot: '-2deg', delay: '1.4s', label: 'Project Altair Science Lead' },
  { src: '/images/slide1.jpeg', rot: '3deg', delay: '1.6s', label: 'Tech4Good · Huawei' },
]

const floatClass = ['float-a', 'float-b', 'float-c', 'float-a', 'float-b']

// Typewriter hook
function useTypewriter(words: string[], speed = 80, pause = 2000) {
  const [text, setText] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIdx]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setWordIdx(i => (i + 1) % words.length)
    } else {
      timeout = setTimeout(() => {
        setText(prev => deleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1))
      }, deleting ? speed / 2 : speed)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIdx, words, speed, pause])

  return text
}

export default function HomePage() {
  const [active, setActive] = useState(1)
  const [loaded, setLoaded] = useState(false)
  const role = useTypewriter([
    'Communication Engineer',
    'Plasmonics Researcher',
    'Deep Learning Developer',
    'Rover Team Lead',
    'EEE Graduate · IUT',
  ])

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % photos.length), 3500)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="hero-section" style={{ cursor: 'none' }}>
      <HeroCursor />
      <HeroParticles />
      <div className="scan-line" />

      {/* Grid overlay */}
      <div className="absolute inset-0 z-0" style={{
        backgroundImage: 'linear-gradient(rgba(38,255,160,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(38,255,160,0.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(70,35,122,0.25) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(38,255,160,0.12) 0%, transparent 70%)', filter: 'blur(40px)' }} />

      {/* Vertical label — left side */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col items-center gap-4">
        <div className="w-px h-16" style={{ background: 'linear-gradient(to bottom, transparent, rgba(38,255,160,0.4))' }} />
        <p className="font-mono text-[9px] tracking-[0.3em] uppercase"
          style={{ color: 'rgba(255,255,255,0.2)', writingMode: 'vertical-rl', letterSpacing: '0.3em' }}>
          IUT · EEE · Class of 2025
        </p>
        <div className="w-px h-16" style={{ background: 'linear-gradient(to bottom, rgba(38,255,160,0.4), transparent)' }} />
      </div>

      {/* MAIN LAYOUT */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-6 xl:gap-12 items-center min-h-screen py-24">

          {/* ── LEFT: Name block — horizontal editorial style ── */}
          <div className="flex flex-col justify-center">

            {/* Small discipline line — no "Hello World" */}
            {loaded && (
              <div className="greet-anim flex items-center gap-4 mb-8">
                <div className="w-12 h-px" style={{ background: '#26FFA0' }} />
                <span className="font-mono text-[11px] font-bold tracking-[0.25em] uppercase"
                  style={{ color: 'rgba(38,255,160,0.7)' }}>
                  Electrical · Electronic · Communication
                </span>
              </div>
            )}

            {/* Name — horizontal, editorial split */}
            {loaded && (
              <div className="name-reveal mb-1">
                {/* First name — big, solid white */}
                <div className="flex items-baseline gap-4 flex-wrap">
                  <h1 className="font-display font-black text-white"
                    style={{ fontSize: 'clamp(4.5rem,11vw,9.5rem)', lineHeight: 0.88, letterSpacing: '-0.03em' }}>
                    Tasnia
                  </h1>
                  {/* Surname — outline, offset horizontally */}
                  <h1 className="font-display font-black name-reveal-2"
                    style={{
                      fontSize: 'clamp(4.5rem,11vw,9.5rem)',
                      lineHeight: 0.88,
                      letterSpacing: '-0.03em',
                      color: 'transparent',
                      WebkitTextStroke: '2px #26FFA0',
                      marginLeft: '-0.05em',
                    }}>
                    Nafs
                  </h1>
                </div>
              </div>
            )}

            {/* Animated role line */}
            {loaded && (
              <div className="greet-anim-2 mt-6 mb-8 flex items-center gap-3 h-8">
                <span className="w-2 h-2 rounded-full flex-shrink-0 animate-pulse"
                  style={{ background: '#26FFA0' }} />
                <span className="font-mono text-[14px] font-semibold"
                  style={{ color: 'rgba(255,255,255,0.7)', minWidth: 260 }}>
                  {role}
                  <span className="inline-block w-0.5 h-4 ml-0.5 align-middle animate-pulse"
                    style={{ background: '#26FFA0' }} />
                </span>
              </div>
            )}



            {/* CTAs */}
            {loaded && (
              <div className="greet-anim-3 flex flex-wrap gap-4">
                <Link href="/projects"
                  className="flex items-center gap-3 px-8 py-4 font-bold text-[14px] transition-all duration-300 mag-btn btn-clip"
                  style={{ background: '#26FFA0', color: '#0C0A14', boxShadow: '0 0 30px rgba(38,255,160,0.25)' }}>
                  View Projects <ArrowRight size={16} />
                </Link>
                <Link href="/about"
                  className="flex items-center gap-3 px-8 py-4 font-bold text-[14px] transition-all duration-300 border-2 mag-btn"
                  style={{ borderColor: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.7)' }}>
                  About Me
                </Link>
                <a href="/pdfs/cv.pdf" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-4 font-bold text-[14px] transition-all duration-300"
                  style={{ color: 'rgba(38,255,160,0.6)', border: '2px solid rgba(38,255,160,0.2)' }}>
                  CV <ArrowUpRight size={14} />
                </a>
              </div>
            )}

            {/* Bottom stats row */}
            {loaded && (
              <div className="greet-anim-3 flex gap-8 mt-12 pt-8"
                style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                {[
                  { v: '3.86', l: 'CGPA' },
                  { v: '12+', l: 'Projects' },
                  { v: '13+', l: 'Awards' },
                  { v: '2', l: 'Publications' },
                ].map((s, i) => (
                  <div key={i}>
                    <p className="font-display font-black text-[1.6rem] leading-none"
                      style={{ color: i === 0 ? '#26FFA0' : 'white' }}>{s.v}</p>
                    <p className="font-mono text-[9px] tracking-[0.2em] uppercase mt-1"
                      style={{ color: 'rgba(255,255,255,0.3)' }}>{s.l}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ── RIGHT: Floating photo collage — unchanged ── */}
          <div className="relative flex items-center justify-center" style={{ height: '580px' }}>
            {photos.map((p, i) => {
              const isActive = i === active
              const positions = [
                { top: '8%', left: '2%', w: 160, h: 200 },
                { top: '12%', left: '28%', w: 220, h: 290 },
                { top: '5%', right: '2%', w: 155, h: 195 },
                { top: '55%', left: '8%', w: 165, h: 205 },
                { top: '52%', right: '5%', w: 158, h: 198 },
              ]
              const pos = positions[i]

              return (
                <div key={i} onClick={() => setActive(i)}
                  className={`absolute cursor-pointer img-enter ${floatClass[i]}`}
                  style={{
                    ...pos,
                    width: isActive ? pos.w * 1.12 : pos.w,
                    height: isActive ? pos.h * 1.12 : pos.h,
                    '--delay': p.delay,
                    '--rot': p.rot,
                    zIndex: isActive ? 20 : 10,
                    transition: 'all 0.5s cubic-bezier(.22,.68,0,1.2)',
                  } as unknown as React.CSSProperties}>

                  {isActive && (
                    <div className="absolute -inset-2 rounded-sm pointer-events-none"
                      style={{ background: 'rgba(38,255,160,0.15)', filter: 'blur(12px)', zIndex: -1 }} />
                  )}

                  <div className="relative w-full h-full overflow-hidden"
                    style={{
                      border: isActive ? '3px solid #26FFA0' : '2px solid rgba(255,255,255,0.12)',
                      transform: `rotate(${p.rot})`,
                      boxShadow: isActive
                        ? '0 30px 80px rgba(0,0,0,0.7), 0 0 40px rgba(38,255,160,0.3)'
                        : '0 15px 40px rgba(0,0,0,0.5)',
                      transition: 'all 0.5s cubic-bezier(.22,.68,0,1.2)',
                    }}>
                    <Image src={p.src} alt={p.label} fill className="object-cover object-top" />

                    <div className="absolute inset-0 flex items-end transition-opacity duration-300"
                      style={{
                        background: 'linear-gradient(to top, rgba(12,10,20,0.9) 0%, transparent 60%)',
                        opacity: isActive ? 1 : 0.3,
                      }}>
                      <p className="text-white font-mono text-[10px] font-semibold px-3 pb-3 tracking-wide">
                        {p.label}
                      </p>
                    </div>

                    {isActive && <>
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2" style={{ borderColor: '#26FFA0' }} />
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2" style={{ borderColor: '#26FFA0' }} />
                      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2" style={{ borderColor: '#26FFA0' }} />
                      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2" style={{ borderColor: '#26FFA0' }} />
                    </>}
                  </div>

                  <div className="absolute -top-3 -right-3 w-7 h-7 flex items-center justify-center font-mono text-[10px] font-bold"
                    style={{
                      background: isActive ? '#26FFA0' : 'rgba(70,35,122,0.8)',
                      color: isActive ? '#0C0A14' : '#fff',
                      transition: 'all 0.3s ease',
                    }}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                </div>
              )
            })}

            <div className="absolute left-1/2 top-1/2 w-px h-32 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              style={{ background: 'linear-gradient(to bottom, transparent, rgba(38,255,160,0.3), transparent)' }} />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 scroll-bounce z-10">
        <ChevronDown size={16} style={{ color: 'rgba(38,255,160,0.5)' }} />
      </div>

      {/* Bottom nav hints */}
      <div className="absolute bottom-8 right-8 z-10 hidden md:flex items-center gap-6">
        {['/about', '/education', '/projects', '/honors', '/contact'].map(href => (
          <Link key={href} href={href}
            className="font-mono text-[10px] tracking-widest uppercase transition-colors duration-200"
            style={{ color: 'rgba(255,255,255,0.2)' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#26FFA0')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.2)')}>
            {href.slice(1)}
          </Link>
        ))}
      </div>
    </div>
  )
}
/ /   f i x  
 