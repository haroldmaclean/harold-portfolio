import Link from 'next/link'
import Image from 'next/image'

export default function HomePage() {
  return (
    <section className='min-h-[calc(100vh-11rem)] flex flex-col items-center justify-start pt-6 pb-12 text-center'>
      <div className='flex flex-col items-center max-w-2xl'>
        {/* Availability Badge */}
        <span className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-medium mb-5'>
          <span className='w-2 h-2 rounded-full bg-emerald-500 animate-pulse' />
          Open to Junior Full-Stack Opportunities
        </span>

        {/* Headshot */}
        <div className='relative w-44 h-44 sm:w-52 sm:h-52 md:w-56 md:h-56 rounded-full overflow-hidden ring-4 ring-white shadow-xl mb-6 bg-slate-200'>
          <Image
            src='/images/harold-headshot.png'
            alt='Harold Mzumara headshot'
            fill
            priority
            className='object-cover object-top'
          />
        </div>

        {/* Headline */}
        <h1 className='text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight'>
          Harold <span className='text-blue-600'>Mzumara</span>
        </h1>

        {/* Value Proposition */}
        <h2 className='mt-4 text-lg sm:text-xl text-slate-600 font-medium leading-relaxed'>
          Junior Full-Stack Developer building scalable web apps with{' '}
          <span className='text-slate-900 font-semibold'>React</span>,{' '}
          <span className='text-slate-900 font-semibold'>Next.js</span>,{' '}
          <span className='text-slate-900 font-semibold'>Node.js</span> &amp;{' '}
          <span className='text-slate-900 font-semibold'>MongoDB</span>.
        </h2>

        {/* Bio */}
        <p className='mt-4 text-base text-slate-500 max-w-xl leading-relaxed'>
          Junior Full-Stack Developer building practical web applications with
          JavaScript, React, Node.js, Express and MongoDB. Based in Cape Town,
          South Africa. I enjoy turning real-world problems into reliable web
          applications, with hands-on experience in responsive interfaces, REST
          APIs, authentication, database-driven features and payment
          integration.
        </p>

        {/* CTAs */}
        <div className='flex flex-wrap justify-center gap-3 mt-8'>
          <Link
            href='/projects'
            className='px-6 py-3 text-sm font-semibold rounded-lg bg-blue-600 text-white shadow-sm hover:bg-blue-700 hover:-translate-y-0.5 transition-all'
          >
            View My Projects
          </Link>

          <Link
            href='/assets/Harold_Mzumara_Portfolio-cv.pdf'
            download
            className='px-6 py-3 text-sm font-semibold rounded-lg bg-white text-slate-800 border border-slate-300 shadow-sm hover:border-slate-400 hover:-translate-y-0.5 transition-all'
          >
            Download CV
          </Link>
        </div>
      </div>
    </section>
  )
}
