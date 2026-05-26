import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'

export const metadata: Metadata = {
  title: 'Tasnia Nafs — EEE Engineer · Researcher · Rover Lead',
  description: 'Portfolio of Tasnia Nafs — EEE graduate from IUT, plasmonics researcher, deep learning engineer, and international rover competition team lead.',
  keywords: ['Tasnia Nafs','EEE','IUT','Plasmonics','Communication Engineering','Deep Learning','Robotics'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
