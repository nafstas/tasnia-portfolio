import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, FileText, Users, ExternalLink, Tag, Calendar } from 'lucide-react'
import { projects } from '@/data'
import ProjectSlider from '@/components/sections/ProjectSlider'

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }))
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find(p => p.slug === params.slug)
  if (!project) notFound()

  const currentIdx = projects.findIndex(p => p.slug === params.slug)
  const prev = projects[currentIdx - 1] || null
  const next = projects[currentIdx + 1] || null

  return (
    <div className="min-h-screen pt-24 pb-20 bg-white dot-grid">
      <div className="max-w-5xl mx-auto px-6">

        {/* Back */}
        <Link href="/projects"
          className="inline-flex items-center gap-2 font-mono text-[13px] font-bold mb-10 transition-colors group"
          style={{ color: '#46237A' }}>
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </Link>

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-[11px] font-bold px-3 py-1.5 border-2"
              style={{ borderColor: 'rgba(70,35,122,0.2)', background: 'rgba(70,35,122,0.05)', color: '#46237A' }}>
              {project.category}
            </span>
            {project.featured && (
              <span className="font-mono text-[11px] font-bold px-3 py-1.5 border-2"
                style={{ borderColor: 'rgba(38,255,160,0.4)', background: 'rgba(38,255,160,0.08)', color: '#009960' }}>
                ★ Featured
              </span>
            )}
          </div>

          <h1 className="font-display font-black text-ink leading-tight mb-4"
            style={{ fontSize: 'clamp(2rem,5vw,3.5rem)' }}>
            {project.title}
          </h1>

          <div className="flex items-center gap-2 mb-6" style={{ color: 'rgba(12,10,20,0.45)' }}>
            <Calendar size={14} />
            <span className="font-mono text-[13px] font-semibold">{project.period}</span>
          </div>

          {/* Cyan divider */}
          <div className="h-1 w-24" style={{ background: 'linear-gradient(90deg, #26FFA0, transparent)' }} />
        </div>

        {/* Photo Slider — center stage */}
        {project.images.length > 0 && (
          <div className="mb-14 p-8 border-2" style={{ borderColor: 'rgba(70,35,122,0.1)', background: '#F7F5F2' }}>
            <p className="font-mono text-[11px] font-bold tracking-widest uppercase mb-6"
              style={{ color: 'rgba(70,35,122,0.6)' }}>
              Project Gallery · {project.images.length} photos
            </p>
            <ProjectSlider images={project.images} title={project.title} />
          </div>
        )}

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-[1fr_280px] gap-10">

          {/* Left — main content */}
          <div>
            {/* Summary */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-6 h-0.5" style={{ background: '#26FFA0' }} />
                <h2 className="font-mono text-[11px] font-bold tracking-widest uppercase" style={{ color: '#46237A' }}>
                  Project Summary
                </h2>
              </div>
              <p className="text-ink/80 text-[17px] font-semibold leading-[1.85]">
                {project.description}
              </p>
            </div>

            {/* Tech Stack */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-6 h-0.5" style={{ background: '#26FFA0' }} />
                <h2 className="font-mono text-[11px] font-bold tracking-widest uppercase" style={{ color: '#46237A' }}>
                  Tech Stack
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>

            {/* Team */}
            {project.teammates.length > 0 && (
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-6 h-0.5" style={{ background: '#26FFA0' }} />
                  <h2 className="font-mono text-[11px] font-bold tracking-widest uppercase" style={{ color: '#46237A' }}>
                    Team
                  </h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  {project.teammates.map(t => (
                    <div key={t} className="flex items-center gap-2 px-4 py-2.5 border-2"
                      style={{ borderColor: 'rgba(70,35,122,0.12)', background: 'rgba(70,35,122,0.04)' }}>
                      <Users size={13} style={{ color: '#46237A' }} />
                      <span className="font-semibold text-[14px] text-ink/80">{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* YouTube */}
            {project.youtubeId && (
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-6 h-0.5" style={{ background: '#26FFA0' }} />
                  <h2 className="font-mono text-[11px] font-bold tracking-widest uppercase" style={{ color: '#46237A' }}>
                    Demo Video
                  </h2>
                </div>
                <div className="overflow-hidden border-2" style={{ borderColor: '#26FFA020' }}>
                  <iframe
                    src={`https://www.youtube.com/embed/${project.youtubeId}`}
                    className="w-full aspect-video"
                    allowFullScreen title={project.title}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Right — sidebar */}
          <div className="space-y-5">

            {/* PDF Report */}
            {project.pdf && (
              <div className="p-6 border-2" style={{ borderColor: 'rgba(70,35,122,0.12)', background: 'rgba(70,35,122,0.03)' }}>
                <p className="font-mono text-[10px] font-bold tracking-widest uppercase mb-4" style={{ color: 'rgba(70,35,122,0.6)' }}>
                  Report
                </p>
                <a href={project.pdf} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 w-full px-5 py-3.5 font-bold text-[14px] transition-all btn-clip"
                  style={{ background: '#46237A', color: 'white' }}>
                  <FileText size={16} />
                  View Full Report
                  <ExternalLink size={13} className="ml-auto" />
                </a>
              </div>
            )}

            {/* Category info */}
            <div className="p-6 border-2" style={{ borderColor: 'rgba(38,255,160,0.25)', background: 'rgba(38,255,160,0.04)' }}>
              <p className="font-mono text-[10px] font-bold tracking-widest uppercase mb-3" style={{ color: '#009960' }}>
                Details
              </p>
              <div className="space-y-3">
                <div>
                  <p className="font-mono text-[11px] text-ink/40 font-semibold">Category</p>
                  <p className="font-bold text-[15px] text-ink">{project.category}</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-ink/40 font-semibold">Period</p>
                  <p className="font-bold text-[15px] text-ink">{project.period}</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] text-ink/40 font-semibold">Photos</p>
                  <p className="font-bold text-[15px] text-ink">{project.images.length} images</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Prev / Next navigation */}
        <div className="mt-16 pt-10 border-t-2 grid grid-cols-2 gap-5" style={{ borderColor: 'rgba(70,35,122,0.1)' }}>
          {prev ? (
            <Link href={`/projects/${prev.slug}`}
              className="group p-6 border-2 hover:border-violet/30 transition-all card-hover"
              style={{ borderColor: 'rgba(70,35,122,0.1)' }}>
              <p className="font-mono text-[10px] font-bold tracking-widest uppercase mb-2" style={{ color: 'rgba(70,35,122,0.5)' }}>
                ← Previous
              </p>
              <p className="font-display font-bold text-ink text-[1.1rem] leading-snug group-hover:text-violet transition-colors">
                {prev.title}
              </p>
            </Link>
          ) : <div />}

          {next ? (
            <Link href={`/projects/${next.slug}`}
              className="group p-6 border-2 hover:border-violet/30 transition-all card-hover text-right"
              style={{ borderColor: 'rgba(70,35,122,0.1)' }}>
              <p className="font-mono text-[10px] font-bold tracking-widest uppercase mb-2" style={{ color: 'rgba(70,35,122,0.5)' }}>
                Next →
              </p>
              <p className="font-display font-bold text-ink text-[1.1rem] leading-snug group-hover:text-violet transition-colors">
                {next.title}
              </p>
            </Link>
          ) : <div />}
        </div>
      </div>
    </div>
  )
}
