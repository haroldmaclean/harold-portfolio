export default function AboutSection() {
  const coreSkills = [
    'JavaScript (ES6+)',
    'TypeScript',
    'React',
    'Redux Toolkit',
    'Next.js',
    'Node.js',
    'Express',
    'MongoDB',
    'REST APIs',
    'Tailwind CSS',
    'Git / GitHub',
    'Agile Methodology',
  ]

  return (
    <section className='max-w-4xl mx-auto bg-white/95 border border-slate-200/90 rounded-2xl p-6 sm:p-10 shadow-sm'>
      <h1 className='text-3xl sm:text-4xl font-extrabold text-slate-900 border-b-4 border-blue-600 pb-2 mb-6'>
        About Me
      </h1>

      <div className='space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed'>
        <p>
          Hello! I&apos;m Harold Mzumara, a{' '}
          <strong className='text-slate-900 font-semibold'>
            Junior Full-Stack Web Developer
          </strong>{' '}
          specializing in building robust, data-driven applications. My passion
          lies at the intersection of reliable backends and intuitive user
          interfaces.
        </p>
        <p>
          I primarily work with the{' '}
          <strong className='text-slate-900 font-semibold'>MERN stack</strong>{' '}
          (MongoDB, Express, React, Node.js) and{' '}
          <strong className='text-slate-900 font-semibold'>Next.js</strong> for
          scalable applications such as Our Store and Nutrify, alongside
          hands-on practice builds like Redux Dashboard.
        </p>
        <p>
          I am currently seeking a role where I can apply my skills in a
          collaborative team environment and contribute to product development.
          Let&apos;s build something great!
        </p>
      </div>

      <h2 className='text-2xl font-bold text-slate-900 mt-10 mb-4'>
        Core Technologies
      </h2>
      <div className='flex flex-wrap gap-2.5'>
        {coreSkills.map((skill) => (
          <span
            key={skill}
            className='px-3.5 py-1 text-sm font-medium text-blue-900 bg-blue-50 border border-blue-200/80 rounded-full'
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}
