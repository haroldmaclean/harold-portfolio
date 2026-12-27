import React from 'react'
import Image from 'next/image'
import { FaEnvelope, FaLinkedin, FaGithub, FaDownload } from 'react-icons/fa'

const ContactLinks = () => {
  const ICON_SIZE = 22

  const links = [
    {
      Icon: FaEnvelope,
      text: 'haroldmacleanb@gmail.com',
      href: 'mailto:haroldmacleanb@gmail.com',
      color: 'text-red-500',
      isEmail: true,
    },
    {
      Icon: FaLinkedin,
      text: 'LinkedIn Profile',
      href: 'https://www.linkedin.com/in/haroldmj',
      color: 'text-blue-700',
    },
    {
      Icon: FaGithub,
      text: 'GitHub Repository',
      href: 'https://github.com/haroldmaclean',
      color: 'text-slate-900',
    },
  ]

  return (
    <div className='max-w-xl mx-auto p-6 sm:p-8 bg-white/95 border border-slate-200/90 rounded-2xl shadow-lg'>
      <h2 className='text-2xl sm:text-3xl font-bold text-center mb-6 text-slate-900'>
        Get In Touch
      </h2>

      <div className='space-y-4'>
        {links.map((link) => (
          <div
            key={link.href}
            className='flex items-center justify-center gap-3'
          >
            <link.Icon size={ICON_SIZE} className={link.color} />
            <a
              href={link.href}
              target={link.isEmail ? '_self' : '_blank'}
              rel='noopener noreferrer'
              className={`text-base sm:text-lg text-slate-700 hover:text-blue-600 transition-colors font-medium ${
                link.isEmail ? 'underline' : ''
              }`}
            >
              {link.text}
            </a>
          </div>
        ))}
      </div>

      <div className='text-center mt-8'>
        <a
          href='/assets/Harold_Mzumara_Portfolio-cv.pdf'
          download
          className='inline-flex items-center bg-blue-600 text-white text-base sm:text-lg font-semibold px-7 py-3 rounded-lg shadow-md hover:bg-blue-700 transition-colors'
        >
          <FaDownload size={18} className='mr-3' />
          Download CV (PDF)
        </a>
      </div>

      <div className='flex flex-col items-center mt-10 pt-6 border-t border-slate-200'>
        <Image
          src='/qr/portfolio-qr.png'
          alt='Scan QR to view portfolio'
          width={120}
          height={120}
          className='mx-auto rounded border-4 border-slate-100 shadow'
        />
        <span className='text-sm text-slate-500 mt-3'>
          Scan to view my portfolio on mobile
        </span>
      </div>
    </div>
  )
}

export default ContactLinks
