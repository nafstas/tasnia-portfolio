'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown } from 'lucide-react'

const aboutDropdown = [
  { href: '/about',        label: 'Overview',           desc: 'Bio & research' },
  { href: '/experience',   label: 'Experience',         desc: 'Industry & volunteering' },
  { href: '/about#research-interests', label: 'Research Interests', desc: 'Plasmonics, 5G, AI' },
  { href: '/about#research-experience', label: 'Research Experience', desc: 'Thesis & short courses' },
  { href: '/honors',       label: 'Honors & Awards',    desc: '13 recognitions' },
  { href: '/certificates', label: 'Certificates',       desc: '12 certifications' },
]

const navLinks = [
  { href: '/education', label: 'Education' },
  { href: '/skills',    label: 'Skills' },
  { href: '/projects',  label: 'Projects' },
  { href: '/contact',   label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'
  const dropRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setDropOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Close dropdown on route change
  useEffect(() => { setDropOpen(false); setOpen(false) }, [pathname])

  const navBg = scrolled || !isHome ? 'bg-white/95 backdrop-blur-md border-b border-violet/10 shadow-sm' : 'bg-transparent'
  const textCol = isHome && !scrolled ? 'text-white/60' : 'text-ink/60'
  const activeCol = isHome && !scrolled ? 'text-white' : 'text-violet'
  const logoCol = isHome && !scrolled ? '#ffffff' : '#46237A'

  const isAboutActive = ['/about', '/honors', '/certificates', '/experience'].some(p => pathname.startsWith(p))

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between" style={{height:'70px'}}>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <span className="font-display italic font-black text-[1.5rem] transition-colors duration-300"
              style={{color: logoCol}}>
              Tasnia Nafs
            </span>
            <span className="w-2 h-2 rounded-full transition-transform duration-300 group-hover:scale-150 flex-shrink-0"
              style={{background:'#26FFA0', boxShadow:'0 0 8px rgba(38,255,160,0.6)'}}/>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">

            {/* About dropdown */}
            <div ref={dropRef} className="relative">
              <button
                onClick={() => setDropOpen(p => !p)}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-bold tracking-wide transition-all duration-200 ${
                  isAboutActive ? activeCol : textCol
                } hover:text-violet`}>
                About
                <ChevronDown size={14} className={`transition-transform duration-200 ${dropOpen ? 'rotate-180' : ''}`}/>
                {isAboutActive && (
                  <span className="absolute bottom-0 left-4 right-4 h-[3px] rounded-t-full" style={{background:'#26FFA0'}}/>
                )}
              </button>

              {/* Dropdown panel */}
              {dropOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-white border-2 border-violet/10 shadow-xl shadow-violet/10 z-50"
                  style={{clipPath:'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)'}}>

                  {/* Cyan top accent */}
                  <div className="h-0.5 w-full" style={{background:'linear-gradient(90deg, #26FFA0, transparent)'}}/>

                  {aboutDropdown.map((item, i) => (
                    <Link key={i} href={item.href}
                      className={`flex flex-col px-5 py-3.5 hover:bg-violet/5 transition-all border-b border-violet/5 last:border-0 group ${
                        pathname === item.href ? 'bg-cyan/8' : ''
                      }`}>
                      <div className="flex items-center justify-between">
                        <span className={`text-[14px] font-bold transition-colors ${
                          pathname === item.href ? 'text-violet' : 'text-ink group-hover:text-violet'
                        }`}>
                          {item.label}
                        </span>
                        {pathname === item.href && (
                          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{background:'#26FFA0'}}/>
                        )}
                      </div>
                      <span className="font-mono text-[11px] text-ink/40 mt-0.5">{item.desc}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Other nav links */}
            {navLinks.map(link => {
              const active = pathname === link.href
              return (
                <Link key={link.href} href={link.href}
                  className={`relative px-4 py-2.5 text-[14px] font-bold tracking-wide transition-all duration-200 ${
                    active ? activeCol : `${textCol} hover:text-violet`
                  }`}>
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-4 right-4 h-[3px] rounded-t-full" style={{background:'#26FFA0'}}/>
                  )}
                </Link>
              )
            })}

            <a href="https://drive.google.com/file/d/1eUSRYXZNiMK3ZUwXTbHt8k52rmsyg9r_/view?usp=sharing"
              target="_blank" rel="noopener noreferrer"
              className="ml-3 px-6 py-2.5 text-white text-[14px] font-black hover:opacity-90 transition-all btn-clip"
              style={{background:'#46237A'}}>
              CV ↗
            </a>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setOpen(!open)}
            className={`md:hidden p-2 transition-colors ${isHome && !scrolled ? 'text-white/70' : 'text-ink/70'}`}>
            {open ? <X size={24}/> : <Menu size={24}/>}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="absolute inset-0 bg-ink/30 backdrop-blur-sm" onClick={() => setOpen(false)}/>
        <div className={`absolute top-0 right-0 h-full w-72 bg-white shadow-2xl pt-20 transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}>

          {/* About accordion */}
          <button
            onClick={() => setMobileAboutOpen(p => !p)}
            className="flex items-center justify-between w-full px-5 py-4 text-[15px] font-bold border-l-4 transition-all border-transparent text-ink/60 hover:text-ink hover:border-violet/30">
            About
            <ChevronDown size={16} className={`transition-transform ${mobileAboutOpen ? 'rotate-180' : ''}`}/>
          </button>

          {mobileAboutOpen && (
            <div className="ml-5 border-l-2 border-cyan/30 pl-4 pb-2">
              {aboutDropdown.map((item, i) => (
                <Link key={i} href={item.href} onClick={() => setOpen(false)}
                  className="block py-2.5 text-[14px] font-semibold text-ink/60 hover:text-violet transition-colors">
                  {item.label}
                </Link>
              ))}
            </div>
          )}

          {navLinks.map(link => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}
              className={`flex items-center px-5 py-4 text-[15px] font-bold border-l-4 transition-all ${
                pathname === link.href
                  ? 'border-cyan text-violet bg-cyan/10'
                  : 'border-transparent text-ink/60 hover:text-ink hover:border-violet/30'
              }`}
              style={pathname === link.href ? {borderColor:'#26FFA0'} : {}}>
              {link.label}
            </Link>
          ))}

          <a href="https://drive.google.com/file/d/1eUSRYXZNiMK3ZUwXTbHt8k52rmsyg9r_/view?usp=sharing"
            target="_blank" rel="noopener noreferrer"
            className="mx-5 mt-6 block text-center px-5 py-4 text-white font-black text-[15px]"
            style={{background:'#46237A'}}>
            Download CV ↗
          </a>
        </div>
      </div>
    </>
  )
}
