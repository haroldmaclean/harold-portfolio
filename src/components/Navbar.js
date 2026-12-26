'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const isActive = (href) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header className='sticky top-0 z-50 w-full pt-3 px-4 sm:px-6'>
      <div className='max-w-5xl mx-auto rounded-2xl backdrop-blur-xl bg-white/75 border border-slate-200/80 shadow-[0_8px_30px_rgb(15,23,42,0.05)]'>
        <div className='px-4 sm:px-6 h-16 flex items-center justify-between'>
          {/* Brand */}
          <Link
            href='/'
            onClick={() => setOpen(false)}
            className='flex items-center gap-2.5 font-extrabold text-xl sm:text-2xl tracking-tight text-slate-900 hover:text-blue-600 transition-colors'
          >
            <span className='inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white text-sm font-bold font-mono shadow-sm'>
              HM
            </span>
            <span>
              Harold<span className='text-blue-600'>.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className='hidden md:flex items-center gap-1 text-sm font-medium'>
            {navItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3.5 py-1.5 rounded-lg transition-all ${
                    active
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}

            <Link
              href='/contact'
              aria-current={isActive('/contact') ? 'page' : undefined}
              className={`ml-2 px-4 py-1.5 rounded-lg font-semibold transition-all ${
                isActive('/contact')
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-900 text-white hover:bg-blue-600 shadow-sm'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            type='button'
            onClick={() => setOpen((prev) => !prev)}
            aria-label='Toggle navigation menu'
            aria-expanded={open}
            className='md:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors'
          >
            {open ? <HiX size={20} /> : <HiMenuAlt3 size={20} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {open && (
          <nav className='md:hidden px-4 pb-4 pt-2 border-t border-slate-200/70 flex flex-col gap-1.5 text-sm font-medium'>
            {navItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`px-3.5 py-2 rounded-lg transition-colors ${
                    active
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
            <Link
              href='/contact'
              onClick={() => setOpen(false)}
              className='mt-1 px-3.5 py-2 rounded-lg bg-slate-900 text-white text-center font-semibold hover:bg-blue-600 transition-colors'
            >
              Contact
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
