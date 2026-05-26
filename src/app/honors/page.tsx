import { SectionHeader } from '@/components/ui'
import { honors } from '@/data'
import { Trophy, Star, Medal } from 'lucide-react'

export default function HonorsPage() {
  const competitions = honors.filter(h => h.type === 'competition')
  const awards = honors.filter(h => h.type === 'award')
  return (
    <div className="min-h-screen pt-28 pb-20 bg-white dot-grid">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader label="05 / honors" title="Honors & Awards" subtitle={`${honors.length} recognitions across international competitions, scholarships, and academic excellence.`} />

        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-11 h-11 flex items-center justify-center bg-cyan/20 text-violet"><Trophy size={20}/></div>
            <h3 className="font-display font-bold text-[1.3rem] text-ink">Competitions & Rankings</h3>
          </div>
          <div className="space-y-3">
            {competitions.map((h, i) => (
              <div key={i} className="group flex items-center justify-between p-6 bg-white border-2 border-violet/8 hover:border-cyan/60 hover:bg-cyan/4 transition-all duration-200">
                <div className="flex items-center gap-6">
                  <span className="font-mono text-[14px] font-black text-cyan w-7 flex-shrink-0">{String(i+1).padStart(2,'0')}</span>
                  <div>
                    <p className="font-bold text-ink text-[17px] group-hover:text-violet transition-colors">{h.title}</p>
                    <p className="font-mono text-[13px] font-bold text-violet mt-1">{h.position}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                  <Trophy size={15} className="text-cyan opacity-0 group-hover:opacity-100 transition-opacity"/>
                  <span className="font-mono text-[13px] font-bold text-ink/45">{h.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-11 h-11 flex items-center justify-center bg-violet/10 text-violet"><Star size={20}/></div>
            <h3 className="font-display font-bold text-[1.3rem] text-ink">Awards & Recognitions</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {awards.map((h, i) => (
              <div key={i} className="group bg-white border-2 border-violet/10 p-7 card-hover hover:border-cyan/50">
                <div className="w-10 h-10 flex items-center justify-center bg-cyan/15 text-violet mb-5 group-hover:bg-cyan group-hover:text-ink transition-all duration-200">
                  <Medal size={18}/>
                </div>
                <p className="font-display font-bold text-[1.1rem] text-ink mb-2 group-hover:text-violet transition-colors">{h.title}</p>
                <p className="font-mono text-[13px] font-bold text-violet mb-3">{h.position}</p>
                <span className="font-mono text-[12px] font-bold text-cyan">{h.year}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
