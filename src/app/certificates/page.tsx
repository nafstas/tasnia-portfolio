import Link from 'next/link'
import { ExternalLink, ArrowLeft, Award } from 'lucide-react'
import { SectionHeader } from '@/components/ui'

const certificates = [
  // With actual PDF files
  {
    title: 'Banglalink Womentor 4.0',
    issuer: 'Banglalink',
    year: 2024,
    category: 'Industry',
    pdf: '/certificates/womentor.pdf',
    color: '#FF6B35',
    desc: 'Successfully completed Banglalink\'s flagship women empowerment and career development program.',
  },
  {
    title: 'Next-Gen Photonics: Emerging Concepts & Perspectives',
    issuer: 'Islamic University of Technology',
    year: 2025,
    category: 'Academic',
    pdf: '/certificates/photonics.pdf',
    color: '#46237A',
    desc: 'Short course on plasmonic and photonic device design — IUT Dept. of EEE.',
  },
  {
    title: 'Industrial Training Certificate — Grade A+',
    issuer: 'Islamic University of Technology',
    year: 2025,
    category: 'Industry',
    pdf: '/certificates/industrial-training.pdf',
    color: '#26FFA0',
    desc: 'Industrial training programme of the Dept. of Electrical & Electronic Engineering — Grade A+.',
  },
  {
    title: 'Building Effective Team Cultures',
    issuer: 'Coursera',
    year: 2025,
    category: 'Leadership',
    pdf: '/certificates/coursera-team-culture.pdf',
    color: '#0056D2',
    desc: 'Leading Teams specialization — building high-performance team environments.',
  },
  {
    title: 'Introduction to Business Analytics',
    issuer: 'Coursera',
    year: 2025,
    category: 'Data',
    pdf: '/certificates/coursera-business-analytics.pdf',
    color: '#0056D2',
    desc: 'Communicating with data for strategic business decisions.',
  },
  {
    title: 'Developing as a Leader',
    issuer: 'Coursera',
    year: 2025,
    category: 'Leadership',
    pdf: '/certificates/coursera-developing-leader.pdf',
    color: '#0056D2',
    desc: 'Leading Teams: Developing as a Leader — personal leadership and growth strategies.',
  },
  {
    title: 'Sustainability Reporting',
    issuer: 'Coursera',
    year: 2025,
    category: 'Sustainability',
    pdf: '/certificates/coursera-sustainability.pdf',
    color: '#16A34A',
    desc: 'From regulation to implementation — ESG and sustainability frameworks.',
  },
  {
    title: 'Gender Equality and Energy',
    issuer: 'Coursera',
    year: 2025,
    category: 'Sustainability',
    pdf: '/certificates/coursera-gender-equality.pdf',
    color: '#16A34A',
    desc: 'Intersection of gender equity and the global energy sector.',
  },
  {
    title: 'Technical Foundations of Energy — Power Systems Planning',
    issuer: 'Coursera',
    year: 2025,
    category: 'Technical',
    pdf: '/certificates/coursera-power-planning.pdf',
    color: '#D97706',
    desc: 'Power systems planning fundamentals and energy infrastructure.',
  },
  {
    title: 'Technical Foundations of Energy — Transmission Systems',
    issuer: 'Coursera',
    year: 2025,
    category: 'Technical',
    pdf: '/certificates/coursera-transmission.pdf',
    color: '#D97706',
    desc: 'High-voltage transmission systems design and grid architecture.',
  },
  {
    title: '5G for Everyone',
    issuer: 'Coursera / Qualcomm',
    year: 2023,
    category: 'Technical',
    pdf: null,
    color: '#E11D48',
    desc: 'Fundamentals of 5G NR, spectrum, beamforming and deployment strategies.',
  },
  {
    title: 'MATLAB Onramp',
    issuer: 'MathWorks',
    year: 2023,
    category: 'Technical',
    pdf: null,
    color: '#E87722',
    desc: 'Introduction to MATLAB programming, data manipulation and visualization.',
  },
]

const categoryColors: Record<string, string> = {
  Industry: 'rgba(255,107,53,0.12)',
  Academic: 'rgba(70,35,122,0.12)',
  Leadership: 'rgba(0,86,210,0.10)',
  Data: 'rgba(0,86,210,0.10)',
  Sustainability: 'rgba(22,163,74,0.10)',
  Technical: 'rgba(217,119,6,0.10)',
}

export default function CertificatesPage() {
  const categories = Array.from(new Set(certificates.map(c => c.category)))

  return (
    <div className="min-h-screen pt-28 pb-24 bg-white dot-grid">
      <div className="max-w-6xl mx-auto px-6">

        <Link href="/about"
          className="inline-flex items-center gap-2 font-mono text-[13px] font-bold mb-10 group transition-colors"
          style={{ color: '#46237A' }}>
          <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
          Back to About
        </Link>

        <SectionHeader
          label="certificates"
          title="Certificates"
          subtitle={`${certificates.length} certificates across technical, leadership, sustainability, and industry programs.`}
        />

        {/* Category sections */}
        {categories.map(cat => {
          const catCerts = certificates.filter(c => c.category === cat)
          return (
            <div key={cat} className="mb-14">
              <div className="flex items-center gap-3 mb-6">
                <Award size={16} style={{ color: '#46237A' }} />
                <h3 className="font-display font-bold text-[1.2rem] text-ink">{cat}</h3>
                <span className="font-mono text-[11px] font-bold px-2.5 py-1 ml-1"
                  style={{ background: 'rgba(70,35,122,0.08)', color: '#46237A', border: '1px solid rgba(70,35,122,0.15)' }}>
                  {catCerts.length}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {catCerts.map((cert, i) => (
                  <div key={i}
                    className="group relative bg-white border-2 overflow-hidden card-hover"
                    style={{ borderColor: 'rgba(70,35,122,0.1)' }}>

                    {/* Color top bar */}
                    <div className="h-1.5 w-full" style={{ background: cert.color }} />

                    <div className="p-6">
                      {/* Issuer */}
                      <p className="font-mono text-[10px] font-bold tracking-widest uppercase mb-3"
                        style={{ color: cert.color, opacity: 0.85 }}>
                        {cert.issuer} · {cert.year}
                      </p>

                      {/* Title */}
                      <h4 className="font-display font-bold text-[1rem] text-ink leading-snug mb-3 group-hover:text-violet transition-colors">
                        {cert.title}
                      </h4>

                      {/* Description */}
                      <p className="text-ink/60 text-[13px] font-medium leading-relaxed mb-5">
                        {cert.desc}
                      </p>

                      {/* View certificate button */}
                      {cert.pdf ? (
                        <a href={cert.pdf} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-mono text-[11px] font-bold px-4 py-2.5 transition-all btn-clip"
                          style={{ background: cert.color, color: 'white' }}>
                          View Certificate <ExternalLink size={11} />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold px-4 py-2.5"
                          style={{ background: 'rgba(70,35,122,0.06)', color: 'rgba(70,35,122,0.4)', border: '1px solid rgba(70,35,122,0.12)' }}>
                          Certificate on file
                        </span>
                      )}
                    </div>

                    {/* Cyan bottom bar on hover */}
                    <div className="cyan-bar" />
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
