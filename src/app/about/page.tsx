import { SectionHeader } from '@/components/ui'
import { profile, research, certificates } from '@/data'
import { FlaskConical, BookOpen, ExternalLink, FileText, Award } from 'lucide-react'
import Image from 'next/image'

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-28 pb-20 bg-white dot-grid">
      <div className="max-w-6xl mx-auto px-6">

        {/* ── INTRO STRIP — horizontal, personal, NOT AI-looking ── */}
        <div className="mb-20 border-2 border-violet/10 bg-white overflow-hidden">
          <div className="flex flex-col md:flex-row">
            {/* Left accent bar */}
            <div className="w-full md:w-1.5 h-1.5 md:h-auto bg-cyan flex-shrink-0" />

            {/* Content */}
            <div className="flex flex-col sm:flex-row gap-0 flex-1">
              {/* Name block */}
              <div className="sm:border-r-2 border-violet/10 px-8 py-7 flex flex-col justify-center sm:min-w-[220px]">
                <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-violet/60 mb-2">01 / about</p>
                <h1 className="font-display font-black text-[2rem] leading-none text-ink mb-1">Tasnia</h1>
                <h1 className="font-display font-black text-[2rem] leading-none" style={{ color: 'transparent', WebkitTextStroke: '2px #7C3AED' }}>Nafs</h1>
                <div className="w-8 h-0.5 bg-cyan mt-4" />
              </div>

              {/* Bio block */}
              <div className="flex-1 px-8 py-7 flex flex-col justify-center">
                <p className="text-ink/80 text-[16px] font-semibold leading-relaxed mb-5 max-w-xl">
                  {profile.bio}
                </p>
                <div className="flex flex-wrap gap-2">
                  {['EEE Graduate', 'Communication Engineer', 'Researcher', 'Rover Lead'].map(tag => (
                    <span key={tag} className="font-mono text-[11px] font-bold px-3 py-1.5 border border-violet/20 text-violet/70 bg-violet/3">{tag}</span>
                  ))}
                </div>
              </div>

              {/* Contact block */}
              <div className="sm:border-l-2 border-violet/10 px-8 py-7 flex flex-col justify-center gap-2 sm:min-w-[200px]">
                <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-violet/50 mb-1">Contact</p>
                <a href={`mailto:${profile.email}`} className="font-mono text-[12px] text-ink/70 hover:text-cyan transition-colors truncate">{profile.email}</a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="font-mono text-[12px] text-violet hover:text-cyan transition-colors flex items-center gap-1">LinkedIn <ExternalLink size={10}/></a>
                <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-ink text-white font-mono text-[11px] font-bold hover:bg-violet transition-colors w-fit">
                  Download CV <ExternalLink size={10}/>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Interests */}
        <div className="mb-16" id="research-interests">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-10 h-10 flex items-center justify-center bg-cyan/20 text-violet"><FlaskConical size={20}/></div>
            <h3 className="font-display font-bold text-[1.3rem] text-ink">Research Interests</h3>
          </div>
          <div className="flex flex-wrap gap-3">{profile.interests.map(i => <span key={i} className="tag">{i}</span>)}</div>
        </div>

        {/* Research */}
        <div className="mb-16" id="research-experience">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 flex items-center justify-center bg-cyan/20 text-violet"><BookOpen size={20}/></div>
            <h3 className="font-display font-bold text-[1.3rem] text-ink">Research Experience</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {research.map((r, i) => (
              <div key={i} className="group bg-white border-2 border-violet/10 p-8 card-hover hover:border-cyan/50">
                <span className="tag mb-5 inline-block">{r.subtitle}</span>
                <h4 className="font-display font-bold text-[1.25rem] text-ink mb-4 leading-snug">{r.title}</h4>
                <p className="text-ink/70 text-[15px] font-semibold leading-relaxed mb-5">{r.description}</p>
                <div className="flex flex-wrap gap-2">{r.tags.map(t => <span key={t} className="font-mono text-[12px] font-semibold text-ink/55 bg-ink/5 px-3 py-1">{t}</span>)}</div>
                <div className="cyan-bar mt-5"/>
              </div>
            ))}
          </div>
        </div>

        {/* Certificates */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 flex items-center justify-center bg-violet/10 text-violet"><Award size={20}/></div>
            <h3 className="font-display font-bold text-[1.3rem] text-ink">Certificates</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certificates.map((c, i) => {
              const href = c.pdf || c.image
              const Wrapper = href ? 'a' : 'div'
              const wrapperProps = href
                ? { href, target: '_blank', rel: 'noopener noreferrer' }
                : {}
              return (
                <Wrapper
                  key={i}
                  {...(wrapperProps as any)}
                  className={`group flex flex-col bg-white border-2 border-violet/10 hover:border-cyan/50 hover:bg-cyan/4 transition-all overflow-hidden ${href ? 'cursor-pointer' : ''}`}
                >
                  {/* If it's an image cert, show a thumbnail strip */}
                  {c.image && (
                    <div className="relative w-full h-28 overflow-hidden bg-ink/5">
                      <Image
                        src={c.image}
                        alt={c.title}
                        fill
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    </div>
                  )}
                  <div className="flex items-center justify-between p-5 gap-3 flex-1">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      {(c.pdf || c.image) ? (
                        <FileText size={15} className="text-cyan flex-shrink-0 mt-0.5" />
                      ) : null}
                      <span className="text-ink font-semibold text-[14px] leading-snug">{c.title}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="font-mono text-[12px] font-bold text-cyan">{c.year}</span>
                      {href && <ExternalLink size={12} className="text-violet/40 group-hover:text-cyan transition-colors" />}
                    </div>
                  </div>
                </Wrapper>
              )
            })}
          </div>
        </div>

      </div>
    </div>
  )
}
