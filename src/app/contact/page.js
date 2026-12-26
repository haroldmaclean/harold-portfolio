'use client'

import ContactSection from '@/components/ContactSection'
import ContactLinks from '@/components/ContactLinks'

export default function ContactPage() {
  return (
    <div className='py-10'>
      <h1 className='text-3xl sm:text-5xl font-extrabold text-slate-900 text-center mb-12 tracking-tight'>
        Let&apos;s Connect and Build Together
      </h1>

      <div className='max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start'>
        <div className='w-full'>
          <ContactSection />
        </div>

        <div className='w-full'>
          <ContactLinks />
        </div>
      </div>
    </div>
  )
}
