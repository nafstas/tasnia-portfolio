export function SectionHeader({ label, title, subtitle }: {
  label: string; title: string; subtitle?: string
}) {
  return (
    <div className="mb-20">
      <div className="section-label">{label}</div>
      <h2 className="font-display font-black text-ink leading-tight mb-6"
        style={{fontSize:'clamp(2.2rem,5vw,3.8rem)'}}>
        {title}
      </h2>
      {subtitle && (
        <p className="text-ink/75 text-[18px] max-w-2xl leading-relaxed font-semibold">{subtitle}</p>
      )}
    </div>
  )
}

export function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white border-2 border-violet/10 p-8 card-hover hover:border-cyan/40 ${className}`}>
      {children}
    </div>
  )
}
