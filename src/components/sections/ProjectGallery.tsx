'use client'
import { useState } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'

interface Props {
  images: string[]
  title: string
}

export default function ProjectGallery({ images, title }: Props) {
  const [lightbox, setLightbox] = useState<number | null>(null)

  const go = (dir: number) => {
    if (lightbox === null) return
    setLightbox((lightbox + dir + images.length) % images.length)
  }

  // Masonry layout patterns based on count
  const layouts: Record<number, string[]> = {
    1: ['col-span-2 row-span-2'],
    2: ['col-span-2 row-span-2', 'col-span-2 row-span-2'],
    3: ['col-span-4 row-span-2', 'col-span-2 row-span-2', 'col-span-2 row-span-2'],
    4: ['col-span-2 row-span-2', 'col-span-2 row-span-2', 'col-span-2 row-span-2', 'col-span-2 row-span-2'],
    5: ['col-span-2 row-span-2', 'col-span-2 row-span-2', 'col-span-2 row-span-2', 'col-span-1 row-span-2', 'col-span-1 row-span-2'],
    6: ['col-span-2 row-span-2', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-2 row-span-2'],
    7: ['col-span-2 row-span-2', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-2 row-span-2', 'col-span-2 row-span-2'],
    9: ['col-span-2 row-span-2', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1'],
  }

  const getSpan = (i: number) => {
    const pattern = layouts[images.length]
    if (pattern) return pattern[i] || 'col-span-2 row-span-2'
    return i === 0 ? 'col-span-2 row-span-2' : 'col-span-2 row-span-2'
  }

  return (
    <>
      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ background: 'rgba(12,10,20,0.97)' }}
          onClick={() => setLightbox(null)}>

          {/* Close */}
          <button onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 w-11 h-11 flex items-center justify-center border text-white hover:border-cyan transition-all z-10"
            style={{ borderColor: 'rgba(255,255,255,0.2)' }}>
            <X size={18} />
          </button>

          {/* Counter */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 font-mono text-[12px] font-bold tracking-widest"
            style={{ color: '#26FFA0' }}>
            {String(lightbox + 1).padStart(2,'0')} / {String(images.length).padStart(2,'0')}
          </div>

          {/* Image */}
          <div className="relative max-w-5xl max-h-[80vh] w-full mx-20 overflow-hidden"
            onClick={e => e.stopPropagation()}>
            <div className="relative" style={{ maxHeight: '80vh', minHeight: '300px' }}>
              <Image
                src={images[lightbox]}
                alt={`${title} ${lightbox + 1}`}
                width={1200} height={800}
                className="w-full h-auto object-contain"
                style={{ maxHeight: '80vh' }}
              />
              {/* Cyan corners */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2" style={{ borderColor: '#26FFA0' }} />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2" style={{ borderColor: '#26FFA0' }} />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2" style={{ borderColor: '#26FFA0' }} />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2" style={{ borderColor: '#26FFA0' }} />
            </div>
          </div>

          {/* Prev / Next */}
          <button onClick={e => { e.stopPropagation(); go(-1) }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center border text-white hover:bg-white/10 transition-all"
            style={{ borderColor: 'rgba(255,255,255,0.2)' }}>
            <ChevronLeft size={22} />
          </button>
          <button onClick={e => { e.stopPropagation(); go(1) }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center border text-white hover:bg-white/10 transition-all"
            style={{ borderColor: 'rgba(255,255,255,0.2)' }}>
            <ChevronRight size={22} />
          </button>

          {/* Thumbnail strip */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((img, i) => (
              <button key={i}
                onClick={e => { e.stopPropagation(); setLightbox(i) }}
                className="relative overflow-hidden transition-all duration-200"
                style={{
                  width: i === lightbox ? 48 : 36,
                  height: i === lightbox ? 48 : 36,
                  border: i === lightbox ? '2px solid #26FFA0' : '2px solid rgba(255,255,255,0.2)',
                  opacity: i === lightbox ? 1 : 0.5,
                }}>
                <Image src={img} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Gallery label */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <p className="font-mono text-[11px] font-bold tracking-widest uppercase"
            style={{ color: '#46237A', opacity: 0.7 }}>
            Project Gallery · {images.length} photos
          </p>
          <p className="font-mono text-[11px] font-semibold" style={{ color: 'rgba(12,10,20,0.35)' }}>
            click to expand
          </p>
        </div>

        {/* Masonry grid */}
        <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gridAutoRows: '120px' }}>
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden cursor-zoom-in group ${getSpan(i)}`}
              onClick={() => setLightbox(i)}
              style={{ border: '2px solid rgba(70,35,122,0.08)' }}>

              <Image
                src={img}
                alt={`${title} ${i + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Dark overlay on hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                style={{ background: 'rgba(70,35,122,0.6)' }}>
                <div className="flex flex-col items-center gap-2">
                  <ZoomIn size={20} color="white" />
                  <span className="font-mono text-[10px] font-bold text-white tracking-widest">
                    {String(i + 1).padStart(2,'0')}
                  </span>
                </div>
              </div>

              {/* Cyan bottom bar */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{ background: '#26FFA0' }} />
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
