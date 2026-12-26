export default function ProjectCard({ title, description, link, tech = [] }) {
  return (
    <article className='group flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 shadow-xs hover:shadow-md hover:border-blue-300 transition-all duration-200'>
      <div>
        <h3 className='text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors'>
          {title}
        </h3>
        <p className='mt-2 text-sm text-slate-600 leading-relaxed'>
          {description}
        </p>

        {tech.length > 0 && (
          <div className='flex flex-wrap gap-1.5 mt-4'>
            {tech.map((item) => (
              <span
                key={item}
                className='px-2.5 py-0.5 text-xs font-medium rounded-md bg-slate-100 text-slate-700 border border-slate-200/70'
              >
                {item}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className='mt-6 pt-4 border-t border-slate-100'>
        <a
          href={link}
          target='_blank'
          rel='noopener noreferrer'
          className='inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700'
        >
          Live Demo
          <span
            aria-hidden='true'
            className='transition-transform group-hover:translate-x-0.5'
          >
            &rarr;
          </span>
        </a>
      </div>
    </article>
  )
}
