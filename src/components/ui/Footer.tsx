import Link from 'next/link'
import { Mail, Linkedin, Facebook } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t-2 border-violet/10 bg-cream">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-display italic text-[1.6rem] font-black text-violet">Tasnia Nafs</span>
              <span className="w-2.5 h-2.5 rounded-full bg-cyan shadow-lg" style={{boxShadow:'0 0 8px rgba(38,255,160,0.6)'}}/>
            </div>
            <p className="text-ink/60 text-[15px] font-semibold">EEE Graduate · IUT Dhaka · Communication Engineering</p>
          </div>
          <div className="flex items-center gap-4">
            {[
              {href:`mailto:tasnianafs@iut-dhaka.edu`, icon:<Mail size={17}/>},
              {href:'https://www.linkedin.com/in/tasnia-nafs-a9442b213/', icon:<Linkedin size={17}/>},
              {href:'https://www.facebook.com/tasnianafs/', icon:<Facebook size={17}/>},
            ].map((s,i) => (
              <a key={i} href={s.href} target={s.href.startsWith('mailto')?undefined:'_blank'} rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center border-2 border-violet/20 text-violet hover:bg-cyan hover:border-cyan hover:text-ink transition-all duration-200">
                {s.icon}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-10 pt-8 border-t-2 border-violet/8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-ink/50 text-[14px] font-mono font-semibold">© 2025 Tasnia Nafs. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {['/','/about','/projects','/honors','/contact'].map(href => (
              <Link key={href} href={href} className="text-ink/50 hover:text-violet text-[14px] font-mono font-semibold transition-colors">
                {href==='/'?'home':href.slice(1)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
