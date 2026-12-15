// Version 3 navbar: sand, a hairline appears under it once the visitor
// scrolls.
import { useEffect, useState } from 'react'
import { SECTION_IDS } from '../../common/constants/siteInfo'

const LINKS = [
  { label: 'Services', id: SECTION_IDS.services },
  { label: 'Looks', id: SECTION_IDS.transformations },
  { label: 'Stylists', id: SECTION_IDS.artists },
  { label: 'Packages', id: SECTION_IDS.packages },
  { label: 'Visit', id: SECTION_IDS.visit },
]

function V3Navbar() {
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-sand-100/95 backdrop-blur-md transition-[border-color] duration-300 ${
        solid ? 'border-b border-sand-300' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#" className="flex flex-col leading-none">
          <span className="font-display text-[1.65rem] font-semibold tracking-wide text-olive-950">
            Glow <span className="text-clay-500 italic">&amp;</span> Shine
          </span>
          <span className="mt-0.5 text-[12px] font-medium tracking-[0.04em] text-olive-600">Unisex studio</span>
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="relative text-[15px] font-medium text-olive-800 transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-clay-500 after:transition-transform hover:text-olive-950 hover:after:scale-x-100"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`#${SECTION_IDS.booking}`}
          className="rounded-full bg-clay-500 px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-clay-600"
        >
          Book now
        </a>
      </nav>
    </header>
  )
}

export default V3Navbar
