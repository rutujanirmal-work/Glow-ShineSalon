// Version 2 navbar: white, a hairline appears under it once the visitor
// scrolls.
import { useEffect, useState } from 'react'
import { SECTION_IDS } from '../../common/constants/siteInfo'

const LINKS = [
  { label: 'Services', id: SECTION_IDS.services },
  { label: 'Cuts', id: SECTION_IDS.transformations },
  { label: 'Barbers', id: SECTION_IDS.artists },
  { label: 'Memberships', id: SECTION_IDS.packages },
  { label: 'Visit', id: SECTION_IDS.visit },
]

function V2Navbar() {
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
        solid ? 'border-b border-ink-100 shadow-[0_1px_12px_rgb(0_0_0/0.04)]' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#" className="flex flex-col leading-none">
          <span className="font-display text-[1.65rem] font-semibold tracking-wide text-ink-950">
            Glow <span className="text-signal-500 italic">&amp;</span> Shine
          </span>
          <span className="mt-1 text-[9px] font-semibold tracking-[0.5em] text-ink-500 uppercase">Men's grooming</span>
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="relative text-[12px] font-semibold tracking-[0.16em] text-ink-700 uppercase transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-signal-500 after:transition-transform hover:text-ink-950 hover:after:scale-x-100"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`#${SECTION_IDS.booking}`}
          className="bg-ink-950 px-5 py-3 text-[11px] font-bold tracking-[0.18em] text-white uppercase transition-colors hover:bg-signal-500"
        >
          Book a chair
        </a>
      </nav>
    </header>
  )
}

export default V2Navbar
