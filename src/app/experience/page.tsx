import { experience } from '@/data'
import { Briefcase, Award } from 'lucide-react'

export default function ExperiencePage() {
  const industrial = experience.filter(e => e.type === 'Industry')
  const volunteering = experience.filter(e => e.type === 'Volunteering')

  return (
    <div className="min-h-screen pt-28 pb-20 bg-white dot-grid">
      <div className="max-w-6xl mx-auto px-6">

        {/* Page header */}
        <div className="mb-16">
          <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-violet/60 mb-3">02 / experience</p>
          <h1 className="font-display font-black text-[2.5rem] leading-none text-ink mb-4">Experience</h1>
          <div className="w-12 h-0.5 bg-cyan" />
        </div>

        {/* Industrial Experience */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 flex items-center justify-center bg-violet/10 text-violet">
              <Briefcase size={20} />
            </div>
            <h3 className="font-display font-bold text-[1.3rem] text-ink">Industrial Experience</h3>
          </div>
          <div className="space-y-4">
            {industrial.map((e, i) => (
              <div key={i} className="group bg-white border-2 border-violet/10 p-7 hover:border-cyan/50 hover:bg-cyan/3 transition-all duration-200 flex gap-5">
                <div className="w-1.5 bg-cyan rounded flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h4 className="font-bold text-ink text-[17px]">{e.org}</h4>
                      <p className="text-violet font-mono text-[13px] font-semibold mt-1">{e.role}</p>
                    </div>
                    <span className="font-mono text-[13px] font-semibold text-ink/45 flex-shrink-0">{e.period}</span>
                  </div>
                  <p className="text-ink/70 text-[15px] font-semibold leading-relaxed">{e.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Volunteering & Leadership */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 flex items-center justify-center bg-cyan/20 text-violet">
              <Award size={20} />
            </div>
            <h3 className="font-display font-bold text-[1.3rem] text-ink">Volunteering & Leadership</h3>
          </div>
          <div className="space-y-4">
            {volunteering.map((e, i) => (
              <div key={i} className="group bg-white border-2 border-violet/10 p-7 hover:border-violet/30 transition-all flex gap-5">
                <div className="w-1.5 bg-violet/40 rounded flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h4 className="font-bold text-ink text-[17px]">{e.org}</h4>
                      <p className="text-violet font-mono text-[13px] font-semibold mt-1">{e.role}</p>
                    </div>
                    <span className="font-mono text-[13px] font-semibold text-ink/45 flex-shrink-0">{e.period}</span>
                  </div>
                  <p className="text-ink/70 text-[15px] font-semibold leading-relaxed">{e.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
