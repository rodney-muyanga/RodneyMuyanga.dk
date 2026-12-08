import { useEffect, useState } from 'react'
import { nav } from '../../../content/texts'
import Container from '../../building-blocks/Container'
import ArrowLink from '../../building-blocks/ArrowLink'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return

    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 48rem)')
    const onResize = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onResize)

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      id="top"
      className="sticky top-0 z-50 h-16 border-b border-ink/10 bg-paper/95 backdrop-blur-lg md:h-19"
    >
      <Container className="flex h-full items-center justify-between gap-6">
        <a
          href="#top"
          aria-label={nav.homeLabel}
          className="inline-flex min-h-11 items-center text-2xl font-bold tracking-[-0.075em]"
        >
          R<span className="mx-1.5 font-light text-brick-dark">/</span>M
        </a>

        <nav aria-label={nav.ariaLabel} className="hidden items-center gap-6 md:flex lg:gap-9">
          {nav.links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="relative inline-flex min-h-11 items-center text-xs font-bold uppercase tracking-[0.15em] text-muted hover:text-ink after:absolute after:bottom-2 after:left-0 after:h-0.5 after:w-0 after:bg-gradient-brand motion-safe:after:transition-[width] motion-safe:after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <ArrowLink href={`#${nav.contact.id}`} className="hidden lg:inline-flex">
          {nav.contact.label}
        </ArrowLink>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? nav.closeMenu : nav.openMenu}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex size-12 flex-col items-center justify-center gap-2 md:hidden"
        >
          <span
            className={`block h-px w-6 bg-ink motion-safe:transition-transform ${menuOpen ? 'translate-y-[4.5px] rotate-45' : ''}`}
          />
          <span
            className={`block h-px w-6 bg-ink motion-safe:transition-transform ${menuOpen ? '-translate-y-[4.5px] -rotate-45' : ''}`}
          />
        </button>
      </Container>

      <nav
        id="mobile-nav"
        aria-label={nav.ariaLabel}
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-paper md:hidden"
      >
        <Container className="flex flex-col py-7">
          {[...nav.links, nav.contact].map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={closeMenu}
              className="flex min-h-14 items-center border-b border-line text-2xl font-light tracking-tight"
            >
              {link.label}
            </a>
          ))}
        </Container>
      </nav>
    </header>
  )
}

export default Header