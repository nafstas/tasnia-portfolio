'use client'
import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  { src: '/images/slide4.jpeg', caption: 'Banglalink eNNOVATORS — 2nd Runner-Up' },
  { src: '/images/tasnia.jpeg',  caption: 'Tasnia Nafs — EEE Graduate, IUT' },
  { src: '/images/slide1.jpeg', caption: 'Tech4Good — Huawei South Asia Regional' },
  { src: '/images/slide2.jpg',  caption: 'IEEE RAS IUT — Vice Chair Administration' },
  { src: '/images/slide3.jpg',  caption: 'Project Altair — Science Analysis Lead' },
]

export default function PhotoSlider() {
  const [current, setCurrent] = useState(1)
  const [animating, setAnimating] = useState(false)

  const go = useCallback((dir: number) => {
    if (animating) return
    setAnimating(true)
    setCurrent(prev => (prev + dir + slides.length) % slides.length)
    setTimeout(() => setAnimating(false), 650)
  }, [animating])

  // Auto-advance every 3.5s
  useEffect(() => {
    const t = setInterval(() => go(1), 3500)
    return () => clearInterval(t)
  }, [go])

  const getIdx = (offset: number) => (current + offset + slides.length) % slides.length

  return (
    <div className="relative w-full overflow-hidden py-8">

      {/* Track — 3 visible: left, center, right */}
      <div className="flex items-center justify-center gap-5 px-4">

        {/* LEFT */}
        <div
          className="slide-side cursor-pointer flex-shrink-0 relative overflow-hidden border-2 border-violet/10"
          style={{ width: 220, height: 290 }}
          onClick={() => go(-1)}
        >
          <Image src={slides[getIdx(-1)].src} alt={slides[getIdx(-1)].caption} fill className="object-cover object-top" />
          <div className="absolute inset-0 bg-violet/20" />
        </div>

        {/* CENTER — big, focused */}
        <div
          className="slide-center relative overflow-hidden border-4 border-cyan flex-shrink-0"
          style={{ width: 340, height: 430 }}
        >
          <Image
            src={slides[current].src}
            alt={slides[current].caption}
            fill
            className="object-cover object-top"
            priority
          />
          {/* Caption bar */}
          <div className="absolute bottom-0 left-0 right-0 bg-violet/90 backdrop-blur-sm px-5 py-3.5">
            <p className="text-white font-semibold text-[13px] leading-snug">{slides[current].caption}</p>
            <div className="flex gap-1.5 mt-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1 rounded-full transition-all duration-300 ${i === current ? 'bg-cyan w-6' : 'bg-white/30 w-2'}`}
                />
              ))}
            </div>
          </div>
          {/* Cyan corner accent */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-cyan" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-cyan" />
        </div>

        {/* RIGHT */}
        <div
          className="slide-side cursor-pointer flex-shrink-0 relative overflow-hidden border-2 border-violet/10"
          style={{ width: 220, height: 290 }}
          onClick={() => go(1)}
        >
          <Image src={slides[getIdx(1)].src} alt={slides[getIdx(1)].caption} fill className="object-cover object-top" />
          <div className="absolute inset-0 bg-violet/20" />
        </div>
      </div>

      {/* Nav arrows */}
      <button
        onClick={() => go(-1)}
        className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-white border-2 border-violet/20 text-violet hover:bg-cyan hover:border-cyan hover:text-ink transition-all duration-200 shadow-lg z-10"
        aria-label="Previous"
      >
        <ChevronLeft size={20} strokeWidth={2.5} />
      </button>
      <button
        onClick={() => go(1)}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-white border-2 border-violet/20 text-violet hover:bg-cyan hover:border-cyan hover:text-ink transition-all duration-200 shadow-lg z-10"
        aria-label="Next"
      >
        <ChevronRight size={20} strokeWidth={2.5} />
      </button>
    </div>
  )
}
