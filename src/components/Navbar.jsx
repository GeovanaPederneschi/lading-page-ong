import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Como funciona', href: '#como-funciona' },
    { label: 'Histórias', href: '#historias' },
    { label: 'Voluntariado', href: '#voluntario' },
    { label: 'Parceiros', href: '#parceiros' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="text-2xl">🌱</span>
          <span
            className={`font-extrabold text-lg leading-tight transition-colors ${
              scrolled ? 'text-[#E8690A]' : 'text-white'
            }`}
          >
            Instituto<br />
            <span className="text-sm font-semibold opacity-80">Raízes</span>
          </span>
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`font-semibold text-sm hover:text-[#E8690A] transition-colors ${
                  scrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#doacao"
          className="hidden md:inline-flex items-center gap-2 bg-[#E8690A] hover:bg-[#C4570A] text-white font-bold px-5 py-2.5 rounded-full transition-all hover:scale-105 text-sm"
        >
          ❤️ Quero doar
        </a>

        {/* Mobile burger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden flex flex-col gap-1.5 p-1 ${scrolled ? 'text-gray-700' : 'text-white'}`}
        >
          <span className={`block w-6 h-0.5 bg-current transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-current transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-gray-700 hover:text-[#E8690A] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#doacao"
            onClick={() => setMenuOpen(false)}
            className="inline-flex justify-center bg-[#E8690A] text-white font-bold px-5 py-3 rounded-full transition-colors hover:bg-[#C4570A]"
          >
            ❤️ Quero doar
          </a>
        </div>
      )}
    </nav>
  )
}
