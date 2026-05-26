import { SectionHeader } from '@/components/ui'
import { skills } from '@/data'
import { Cpu, Code, Radio, Zap, Layers, BarChart2 } from 'lucide-react'

const iconMap: Record<string, React.ReactNode> = {
  cpu:<Cpu size={24}/>, code:<Code size={24}/>, radio:<Radio size={24}/>,
  zap:<Zap size={24}/>, layers:<Layers size={24}/>, 'bar-chart':<BarChart2 size={24}/>,
}
const iconBg = ['bg-cyan/20','bg-violet/10','bg-cyan/20','bg-violet/10','bg-cyan/20','bg-violet/10']

export default function SkillsPage() {
  return (
    <div className="min-h-screen pt-28 pb-20 bg-white dot-grid">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader label="03 / skills" title="Technical Skills" subtitle="A broad toolkit spanning VLSI, AI/ML, RF design, embedded systems, and electromagnetic simulation." />
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {skills.map((group, i) => (
            <div key={i} className="group bg-white border-2 border-violet/10 p-8 card-hover hover:border-cyan/50">
              <div className="flex items-center gap-4 mb-7 pb-7 border-b-2 border-violet/8">
                <div className={`w-13 h-13 w-12 h-12 flex items-center justify-center text-violet transition-all duration-300 group-hover:bg-cyan group-hover:text-ink ${iconBg[i]}`}>
                  {iconMap[group.icon]}
                </div>
                <h3 className="font-display font-bold text-[1.15rem] text-ink">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map(item => (
                  <span key={item} className="font-mono text-[12px] font-semibold px-3 py-2 bg-ink/4 border-2 border-ink/8 text-ink/70 hover:bg-cyan hover:text-ink hover:border-cyan transition-all duration-200 cursor-default">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 p-8 bg-violet border-2 border-violet">
          <h3 className="font-display font-bold text-[1.2rem] text-white mb-6">Soft Skills</h3>
          <div className="flex flex-wrap gap-3">
            {['Cross-Functional Collaboration','Research','Problem Solving','Strategic Planning','Presentation','Leadership','Teamwork','Communication'].map(s => (
              <span key={s} className="font-mono text-[13px] font-semibold px-5 py-2.5 border-2 border-cyan/35 text-cyan hover:bg-cyan hover:text-ink hover:border-cyan transition-all duration-200 cursor-default">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
