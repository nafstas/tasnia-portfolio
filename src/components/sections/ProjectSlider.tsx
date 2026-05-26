'use client'
import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Props { images: string[]; title: string }

export default function ProjectSlider({ images, title }: Props) {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  const go = useCallback((dir: number) => {
    if (animating) return
    setAnimating(true)
    setCurrent(prev => (prev + dir + images.length) % images.length)
    setTimeout(() => setAnimating(false), 650)
  }, [animating, images.length])

  useEffect(() => {
    if (images.length <= 1) return
    const t = setInterval(() => go(1), 3500)
    return () => clearInterval(t)
  }, [go, images.length])

  const getIdx = (offset: number) => (current + offset + images.length) % images.length

  if (images.length === 0) return null
  if (images.length === 1) return (
    <div className="relative w-full aspect-video overflow-hidden border-2" style={{ borderColor: '#26FFA0' }}>
      <Image src={images[0]} alt={title} fill className="object-cover" />
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2" style={{ borderColor: '#26FFA0' }} />
      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2" style={{ borderColor: '#26FFA0' }} />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2" style={{ borderColor: '#26FFA0' }} />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2" style={{ borderColor: '#26FFA0' }} />
    </div>
  )

  return (
    <div className="relative w-full overflow-hidden py-6 select-none">
      <div className="flex items-center justify-center gap-4">

        {/* LEFT */}
        <div className="flex-shrink-0 cursor-pointer relative overflow-hidden"
          style={{
            width: 200, height: 250,
            opacity: 0.45,
            transform: 'scale(0.82)',
            filter: 'grayscale(30%)',
            transition: 'all 0.6s cubic-bezier(.22,.68,0,1.2)',
            border: '2px solid rgba(70,35,122,0.2)',
          }}
          onClick={() => go(-1)}>
          <Image src={images[getIdx(-1)]} alt="" fill className="object-cover object-top" />
          <div className="absolute inset-0" style={{ background: 'rgba(70,35,122,0.3)' }} />
        </div>

        {/* CENTER */}
        <div className="flex-shrink-0 relative overflow-hidden"
          style={{
            width: 420, height: 320,
            border: '3px solid #26FFA0',
            boxShadow: '0 20px 60px rgba(70,35,122,0.25), 0 0 40px rgba(38,255,160,0.15)',
            transition: 'all 0.6s cubic-bezier(.22,.68,0,1.2)',
          }}>
          <Image src={images[current]} alt={`${title}`} fill className="object-cover object-top" priority />

          {/* Caption + dots */}
          <div className="absolute bottom-0 left-0 right-0 px-4 py-3"
            style={{ background: 'rgba(70,35,122,0.88)', backdropFilter: 'blur(8px)' }}>
            <p className="text-white font-semibold text-[13px] mb-2 truncate">{title}</p>
            <div className="flex gap-1.5">
              {images.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    height: 3,
                    width: i === current ? 24 : 8,
                    background: i === current ? '#26FFA0' : 'rgba(255,255,255,0.3)',
                  }} />
              ))}
            </div>
          </div>

          {/* Cyan corners */}
          <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2" style={{ borderColor: '#26FFA0' }} />
          <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2" style={{ borderColor: '#26FFA0' }} />
        </div>

        {/* RIGHT */}
        <div className="flex-shrink-0 cursor-pointer relative overflow-hidden"
          style={{
            width: 200, height: 250,
            opacity: 0.45,
            transform: 'scale(0.82)',
            filter: 'grayscale(30%)',
            transition: 'all 0.6s cubic-bezier(.22,.68,0,1.2)',
            border: '2px solid rgba(70,35,122,0.2)',
          }}
          onClick={() => go(1)}>
          <Image src={images[getIdx(1)]} alt="" fill className="object-cover object-top" />
          <div className="absolute inset-0" style={{ background: 'rgba(70,35,122,0.3)' }} />
        </div>
      </div>

      {/* Arrows */}
      <button onClick={() => go(-1)}
        className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center transition-all duration-200"
        style={{ border: '2px solid rgba(70,35,122,0.2)', background: 'white', color: '#46237A' }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#26FFA0' }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'white' }}>
        <ChevronLeft size={18} strokeWidth={2.5} />
      </button>
      <button onClick={() => go(1)}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center transition-all duration-200"
        style={{ border: '2px solid rgba(70,35,122,0.2)', background: 'white', color: '#46237A' }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#26FFA0' }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'white' }}>
        <ChevronRight size={18} strokeWidth={2.5} />
      </button>
    </div>
  )
}
