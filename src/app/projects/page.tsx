'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FileText, Cpu, ArrowUpRight } from 'lucide-react'
import { projects } from '@/data'

const categories = ['All', 'AI/ML', 'Embedded', 'Hardware']

// Placeholder gradient thumbnails for projects without photos
const placeholderGradients = [
  'linear-gradient(135deg, #2D1459 0%, #6F41C2 100%)',
  'linear-gradient(135deg, #0a2a1e 0%, #26FFA0 100%)',
  'linear-gradient(135deg, #1a0a2e 0%, #9B76E3 100%)',
  'linear-gradient(135deg, #051a10 0%, #3dffc0 100%)',
  'linear-gradient(135deg, #1e0a3c 0%, #b89ef8 100%)',
]

export default function ProjectsPage() {
  const [active, setActive] = useState('All')
  const [hovered, setHovered] = useState<string | null>(null)
  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)

  return (
    <div className="min-h-screen pt-28 pb-24 bg-white dot-grid">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="mb-16">
          <div className="section-label mb-5">04 / projects</div>
          <h1 className="font-display font-black text-ink leading-none mb-5"
            style={{ fontSize: 'clamp(2.5rem,7vw,5.5rem)' }}>
            Projects
          </h1>
          <p className="text-ink/65 text-[18px] font-semibold max-w-2xl">
            {projects.length} projects spanning embedded systems, AI/ML, hardware, and RF design. Click any project to explore.
          </p>
        </div>

        {/* Filter */}
        <div className="flex gap-3 mb-14 flex-wrap">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActive(cat)}
              className="px-6 py-2.5 text-[13px] font-bold font-mono tracking-wide transition-all duration-200"
              style={active === cat
                ? { background: '#26FFA0', color: '#0C0A14', border: '2px solid #26FFA0' }
                : { border: '2px solid rgba(70,35,122,0.2)', color: 'rgba(12,10,20,0.55)', background: 'transparent' }
              }>
              {cat}
              <span className="ml-2 opacity-40 text-[11px]">
                {cat === 'All' ? projects.length : projects.filter(p => p.category === cat).length}
              </span>
            </button>
          ))}
        </div>

        {/* Thumbnail Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p, i) => {
            const isHovered = hovered === p.slug
            const thumb = (p as any).thumbnail
            const placeholderGrad = placeholderGradients[i % placeholderGradients.length]

            return (
              <Link key={p.slug} href={`/projects/${p.slug}`}
                className="group relative overflow-hidden block"
                style={{ border: '2px solid rgba(70,35,122,0.1)' }}
                onMouseEnter={() => setHovered(p.slug)}
                onMouseLeave={() => setHovered(null)}>

                {/* Thumbnail area */}
                <div className="relative overflow-hidden" style={{ height: 220 }}>
                  {thumb ? (
                    <Image
                      src={thumb}
                      alt={p.title}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    /* Artistic placeholder for projects without photos */
                    <div className="w-full h-full flex items-center justify-center relative"
                      style={{ background: placeholderGrad }}>
                      {/* Noise overlay */}
                      <div className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.15'/%3E%3C/svg%3E")`,
                        }} />
                      {/* Grid pattern */}
                      <div className="absolute inset-0 opacity-10"
                        style={{
                          backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
                          backgroundSize: '30px 30px',
                        }} />
                      <div className="relative z-10 text-center px-6">
                        <Cpu size={36} color="rgba(255,255,255,0.5)" className="mx-auto mb-3" />
                        <p className="font-mono text-[11px] font-bold tracking-widest uppercase text-white/50">
                          {p.category}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center transition-all duration-400"
                    style={{
                      background: 'rgba(70,35,122,0.7)',
                      opacity: isHovered ? 1 : 0,
                      backdropFilter: isHovered ? 'blur(2px)' : 'none',
                    }}>
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 flex items-center justify-center border-2"
                        style={{ borderColor: '#26FFA0', color: '#26FFA0' }}>
                        <ArrowUpRight size={22} />
                      </div>
                      <span className="font-mono text-[12px] font-bold text-white tracking-widest uppercase">
                        View Project
                      </span>
                    </div>
                  </div>

                  {/* Featured badge */}
                  {p.featured && (
                    <div className="absolute top-3 left-3 px-2.5 py-1 font-mono text-[10px] font-black tracking-wider"
                      style={{ background: '#26FFA0', color: '#0C0A14' }}>
                      ★ FEATURED
                    </div>
                  )}

                  {/* Has PDF badge */}
                  {(p as any).pdf && (
                    <div className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center"
                      style={{ background: 'rgba(70,35,122,0.85)', color: '#26FFA0' }}>
                      <FileText size={13} />
                    </div>
                  )}

                  {/* Cyan bottom line on hover */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 transition-all duration-400"
                    style={{
                      background: '#26FFA0',
                      transform: isHovered ? 'scaleX(1)' : 'scaleX(0)',
                      transformOrigin: 'left',
                    }} />
                </div>

                {/* Footer bar */}
                <div className="px-5 py-4 transition-all duration-300"
                  style={{ background: isHovered ? '#46237A' : 'white' }}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] font-bold tracking-widest uppercase mb-1.5 transition-colors"
                        style={{ color: isHovered ? 'rgba(38,255,160,0.8)' : 'rgba(70,35,122,0.5)' }}>
                        {p.category} · {p.period.split('–')[0].trim()}
                      </p>
                      <h3 className="font-display font-bold text-[1rem] leading-snug transition-colors"
                        style={{ color: isHovered ? 'white' : '#0C0A14' }}>
                        {p.title}
                      </h3>
                    </div>
                    <ArrowUpRight size={18}
                      className="flex-shrink-0 mt-1 transition-all duration-300"
                      style={{
                        color: isHovered ? '#26FFA0' : 'rgba(70,35,122,0.3)',
                        transform: isHovered ? 'translate(2px,-2px)' : 'translate(0,0)',
                      }} />
                  </div>

                  {/* Tag row */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {p.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="font-mono text-[10px] font-semibold px-2 py-0.5 transition-all"
                        style={isHovered
                          ? { background: 'rgba(38,255,160,0.15)', color: '#26FFA0', border: '1px solid rgba(38,255,160,0.3)' }
                          : { background: 'rgba(70,35,122,0.06)', color: 'rgba(70,35,122,0.7)', border: '1px solid rgba(70,35,122,0.12)' }
                        }>
                        {tag}
                      </span>
                    ))}
                    {p.tags.length > 3 && (
                      <span className="font-mono text-[10px] font-semibold px-2 py-0.5"
                        style={{ color: isHovered ? 'rgba(255,255,255,0.4)' : 'rgba(70,35,122,0.35)' }}>
                        +{p.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
