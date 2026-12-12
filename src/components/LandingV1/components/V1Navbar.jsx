// Version 1 navbar: transparent over the hero, turns into a dark glass bar
// once the visitor scrolls.
import { useEffect, useState } from 'react'
import { SECTION_IDS } from '../../common/constants/siteInfo'

const LINKS = [
  { label: 'Services', id: SECTION_IDS.services },
  { label: 'Transformations', id: SECTION_IDS.transformations },
  { label: 'Artists', id: SECTION_IDS.artists },
  { label: 'Packages', id: SECTION_IDS.packages },
  { label: 'Visit', id: SECTION_IDS.visit },
]

function V1Navbar() {
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        solid ? 'border-b border-cream-50/10 bg-noir-950/92 backdrop-blur-lg' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#" className="flex flex-col leading-none">
          <span className="font-display text-[1.65rem] font-semibold tracking-wide text-cream-50">
            Glow <span className="text-foil italic">&amp;</span> Shine
          </span>
          <span className="mt-1 text-[9px] tracking-[0.55em] text-gold-300 uppercase">Salon · For Her</span>
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="text-[13px] tracking-[0.12em] text-cream-300 uppercase transition-colors hover:text-gold-300"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`#${SECTION_IDS.booking}`}
          className="rounded-full border border-gold-400/70 px-5 py-2.5 text-[12px] font-medium tracking-[0.14em] text-gold-100 uppercase transition-colors hover:bg-gold-400 hover:text-noir-950"
        >
          Book now
        </a>
      </nav>
    </header>
  )
}

export default V1Navbar
