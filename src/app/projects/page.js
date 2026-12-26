'use client'

import ProjectCard from '@/components/ProjectCard'

export default function ProjectsPage() {
  const projects = [
    {
      title: 'Our Store — Full-Stack E-Commerce',
      description:
        'Full-stack e-commerce platform with authentication, category browsing, shopping cart workflows, order processing, and Stripe payments.',
      link: 'https://haroldstore.vercel.app/',
      tech: [
        'React',
        'Redux Toolkit',
        'Node.js',
        'Express',
        'MongoDB',
        'Stripe',
      ],
    },
    {
      title: 'Redux Dashboard',
      description:
        'Modern product catalog dashboard built with Vite and Redux Toolkit featuring dynamic data fetching and category filtering.',
      link: 'https://redux-dashboard-theta.vercel.app/',
      tech: ['Vanilla JavaScript', 'Redux Toolkit', 'Vite'],
    },
    {
      title: 'Nutrify — Nutrition Planner',
      description:
        'Full-stack MERN calorie and macronutrient tracking application with JWT authentication and personalized meal planning.',
      link: 'https://nutrify-nu.vercel.app/',
      tech: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
    },
  ]

  return (
    <section className='py-12 space-y-8'>
      <div className='space-y-2'>
        <h1 className='text-3xl sm:text-4xl font-bold tracking-tight text-slate-900'>
          Projects
        </h1>
        <p className='text-slate-600 max-w-2xl'>
          Selected full-stack and frontend applications built with React,
          Next.js, Node.js, Express, and MongoDB.
        </p>
      </div>

      <div className='grid gap-6 sm:grid-cols-2'>
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  )
}
