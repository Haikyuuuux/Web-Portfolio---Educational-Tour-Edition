import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

interface NavbarProps {
  activeAccentHex: string
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Certificates', href: '#certifications' },
  { label: 'Visits', href: '#expedition' },
  { label: 'Archive', href: '#archive' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar({ activeAccentHex }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0
      setScrollProgress(Math.min(100, Math.max(0, progress)))
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-40">
      {/* Top scroll progress hairline */}
      <div className="h-[2px] w-full bg-white/[0.04]">
        <div
          className="h-full transition-[width,background-color] duration-150 ease-out"
          style={{
            width: `${scrollProgress}%`,
            backgroundColor: activeAccentHex,
            boxShadow: `0 0 12px ${activeAccentHex}`,
          }}
        />
      </div>

      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-10">
        {/* Minimal floating brand mark (Aikah-style) */}
        <a
          href="#overview"
          className="font-sci pointer-events-auto inline-flex items-center gap-2 text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-80 sm:text-xl"
        >
          <span
            className="h-2 w-2 rounded-full transition-colors duration-500"
            style={{
              backgroundColor: activeAccentHex,
              boxShadow: `0 0 12px ${activeAccentHex}`,
            }}
          />
          <span>ABULOC, H.J.</span>
        </a>

        {/* Minimal floating pill navigation on top-right */}
        <div className="pointer-events-auto flex items-center gap-2">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-lg border border-white/15 bg-[#070B16]/70 px-2 py-1 backdrop-blur-xl md:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-[11px] font-medium tracking-wide text-white/75 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#070B16]/75 text-white backdrop-blur-xl md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile navigation drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-5 rounded-xl border border-white/15 bg-[#070B16]/95 p-3 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
