import { SectionHeader } from '@/components/ui'
import { profile } from '@/data'
import { Mail, Linkedin, Facebook, MessageCircle, ExternalLink, FileText, Download } from 'lucide-react'

const contactLinks = [
  { label:'Email', value:profile.email, href:`mailto:${profile.email}`, icon:<Mail size={22}/>, desc:'Best for formal inquiries and collaborations' },
  { label:'LinkedIn', value:'tasnia-nafs-a9442b213', href:profile.linkedin, icon:<Linkedin size={22}/>, desc:'Connect professionally' },
  { label:'Facebook', value:'tasnianafs', href:profile.facebook, icon:<Facebook size={22}/>, desc:'Personal updates and activity' },
  { label:'WhatsApp', value:profile.phone, href:profile.whatsapp, icon:<MessageCircle size={22}/>, desc:'Quick messages' },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-28 pb-20 bg-white dot-grid">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeader label="06 / contact" title="Get In Touch" subtitle="Open to research collaborations, graduate school discussions, internships, and engineering opportunities." />
        <div className="grid sm:grid-cols-2 gap-4 mb-14">
          {contactLinks.map((c, i) => (
            <a key={i} href={c.href} target={c.href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer"
              className="group flex items-start gap-5 p-7 bg-white border-2 border-violet/10 card-hover hover:border-cyan/50">
              <div className="w-12 h-12 flex items-center justify-center bg-violet/8 text-violet group-hover:bg-cyan group-hover:text-ink transition-all duration-200 flex-shrink-0">
                {c.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[12px] font-bold text-violet/70 tracking-widest uppercase">{c.label}</p>
                  <ExternalLink size={13} className="text-ink/30 group-hover:text-cyan transition-colors flex-shrink-0"/>
                </div>
                <p className="font-bold text-ink text-[16px] mt-1 truncate">{c.value}</p>
                <p className="text-ink/60 text-[14px] font-semibold mt-1">{c.desc}</p>
              </div>
            </a>
          ))}
        </div>
        <div className="bg-violet p-12 text-center">
          <FileText size={36} className="text-cyan mx-auto mb-5"/>
          <h3 className="font-display font-black text-white text-[1.8rem] mb-3">Download Full CV</h3>
          <p className="text-white/65 text-[16px] font-semibold mb-8">Complete academic and professional record including all projects, publications, and references.</p>
          <a href={profile.cv} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 bg-cyan text-ink text-[16px] font-black hover:bg-cyan/90 transition-all btn-clip">
            <Download size={17}/> Open CV
          </a>
        </div>
      </div>
    </div>
  )
}
