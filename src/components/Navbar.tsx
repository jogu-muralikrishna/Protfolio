import { ArrowRight, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { usePortfolio } from '../context/PortfolioContext'

export function Navbar() {
  const { data } = usePortfolio()
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    { label: 'About', href: '#about', show: data.about.paragraphs.length > 0 },
    { label: 'Education', href: '#education', show: Boolean(data.education.college) },
    { label: 'Skills', href: '#skills', show: data.skills.some((s) => s.items.length > 0) },
    { label: 'Projects', href: '#projects', show: data.projects.length > 0 },
    {
      label: 'Certifications',
      href: '#certifications',
      show: data.certifications.length > 0,
    },
    {
      label: 'Achievements',
      href: '#achievements',
      show: data.achievements.length > 0,
    },
  ].filter((item) => item.show)

  return (
    <header className="fixed left-0 top-0 z-40 w-full px-4 pt-5">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/10 bg-[#141416]/70 px-5 py-2.5 shadow-2xl backdrop-blur-xl sm:px-6"
      >
        <a
          href="#top"
          className="text-sm font-semibold tracking-tight text-white/95 transition-opacity hover:opacity-80 sm:text-base"
        >
          {data.hero.name}
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-white/60 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          {data.contact.email && (
            <a
              href="#contact"
              className="group hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/85 backdrop-blur-md transition-all hover:bg-white/10 hover:text-white sm:inline-flex"
            >
              Contact
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          )}

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-white/10 p-2 text-white/80 md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="mx-auto mt-2 max-w-5xl rounded-2xl border border-white/10 bg-[#141416]/95 p-4 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            {data.contact.email && (
              <a
                href="#contact"
                className="rounded-lg px-3 py-1.5 text-sm font-medium"
                style={{ color: 'var(--accent-color)' }}
                onClick={() => setMobileOpen(false)}
              >
                Contact
              </a>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}
