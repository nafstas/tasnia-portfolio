import { SectionHeader } from '@/components/ui'
import { education, publications } from '@/data'
import { ExternalLink, BookOpen } from 'lucide-react'

export default function EducationPage() {
  return (
    <div className="min-h-screen pt-28 pb-20 bg-white dot-grid">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader label="02 / education" title="Education" subtitle="Academic foundation in Electrical & Electronic Engineering with a focus on Communication Engineering at IUT." />

        <div className="relative mb-24">
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-cyan/40" />
          <div className="space-y-14 pl-12">
            {education.map((e, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-12 top-2 w-4 h-4 bg-cyan border-2 border-violet rounded-full shadow-lg"
                  style={{boxShadow:'0 0 12px rgba(38,255,160,0.5)'}}/>
                <span className="font-mono text-[13px] font-bold text-violet/70 tracking-wider">{e.period}</span>
                <h3 className="font-display font-black text-[1.6rem] text-ink mt-2 mb-2">{e.degree}</h3>
                {e.major && <p className="text-violet font-mono text-[14px] font-semibold mb-2">Major: {e.major}</p>}
                <p className="text-ink/70 text-[16px] font-semibold mb-4">{e.institution}</p>
                <span className="px-4 py-2 bg-cyan/15 border-2 border-cyan/35 text-violet font-mono text-[13px] font-bold inline-block mb-4">
                  CGPA: {e.cgpa}
                </span>
                {e.highlights.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {e.highlights.map(h => (
                      <span key={h} className="font-mono text-[12px] font-semibold text-ink/60 bg-violet/5 border-2 border-violet/15 px-3 py-1.5">{h}</span>
                    ))}
                  </div>
                )}

                {/* IUT Campus Video — only under IUT entry */}
                {e.institution === 'Islamic University of Technology' && (
                  <div className="mt-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="w-6 h-0.5" style={{background:'#26FFA0'}}/>
                      <p className="font-mono text-[11px] font-bold tracking-widest uppercase"
                        style={{color:'rgba(70,35,122,0.6)'}}>
                        Campus · Islamic University of Technology
                      </p>
                    </div>
                    <div className="overflow-hidden border-2 border-violet/10 hover:border-cyan/40 transition-all duration-300"
                      style={{maxWidth:580}}>
                      <iframe
                        src="https://www.youtube.com/embed/1LHxu22X9t0"
                        className="w-full aspect-video"
                        allowFullScreen
                        title="Islamic University of Technology Campus"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Publications */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 flex items-center justify-center bg-cyan/20 text-violet"><BookOpen size={20}/></div>
          <h3 className="font-display font-bold text-[1.3rem] text-ink">Publications</h3>
        </div>
        <div className="space-y-5">
          {publications.map((p, i) => (
            <div key={i} className="group bg-white border-2 border-violet/10 p-8 card-hover hover:border-cyan/50">
              <div className="flex items-center gap-3 mb-5">
                <span className="px-4 py-2 bg-violet text-white font-mono text-[12px] font-bold tracking-wider">{p.type}</span>
                <span className="font-mono text-[13px] font-bold text-ink/50">{p.year}</span>
              </div>
              <h4 className="font-display font-bold text-[1.25rem] text-ink leading-snug mb-3 group-hover:text-violet transition-colors">{p.title}</h4>
              <p className="text-ink/65 text-[15px] font-semibold mb-2">{p.authors}</p>
              <p className="text-violet text-[14px] italic font-semibold mb-5">{p.venue}</p>
              <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-[13px] font-semibold text-violet/65 hover:text-violet transition-colors">
                DOI: {p.doi} <ExternalLink size={13}/>
              </a>
              <div className="cyan-bar mt-5"/>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
