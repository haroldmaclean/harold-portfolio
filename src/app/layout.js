import './globals.css'
import { Geist, Geist_Mono } from 'next/font/google'
import Link from 'next/link'
import { Toaster } from 'react-hot-toast'
import Navbar from '@/components/Navbar'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata = {
  title: 'Harold Mzumara | Junior Full-Stack Developer',
  description:
    'Full-stack web developer specializing in JavaScript, TypeScript, React, Redux Toolkit, Node.js, Express, MongoDB, and Next.js.',
}

export default function RootLayout({ children }) {
  return (
    <html lang='en' className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className='font-sans antialiased'>
        <Toaster position='top-right' />
        <div className='min-h-screen flex flex-col'>
          <Navbar />

          <main className='w-full max-w-5xl mx-auto px-6 flex-grow flex flex-col'>
            {children}
          </main>

          <footer className='w-full border-t border-slate-200/80 bg-white/80 backdrop-blur-sm mt-16'>
            <div className='max-w-5xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-slate-500'>
              <p>
                © {new Date().getFullYear()} Harold Mzumara. All rights
                reserved.
              </p>
              <p>Built with Next.js & Tailwind CSS</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
