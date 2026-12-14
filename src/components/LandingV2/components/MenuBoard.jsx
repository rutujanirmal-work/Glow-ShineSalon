// Version 2, section 2: "The Menu". Four tabs (Hair, Beard, Skin, Groom);
// each shows four photo cards with the service details under the photo.
// Hovering a card zooms the photo and slides up a "Book this" bar; switching
// tabs deals the new cards in one after another. On desktop the photos
// stretch to fill the screen height, so the section always fits one screen.
import { useState } from 'react'
import { SALON, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { MENU_PHOTO_SIZES, MENU_TABS, menuPhoto, menuSrcSet } from '../constants/servicesContent'
import { IconArrow, IconWhatsApp } from './V2Icons'

function MenuBoard() {
  const [tab, setTab] = useState(0)
  const current = MENU_TABS[tab]

  // Arrow keys move between tabs.
  const onTabKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (tab + (e.key === 'ArrowRight' ? 1 : -1) + MENU_TABS.length) % MENU_TABS.length
    setTab(next)
    e.currentTarget.parentElement.children[next]?.focus()
  }

  return (
    <section
      id={SECTION_IDS.services}
      aria-labelledby="menu-title"
      className="relative border-t border-ink-100 bg-white py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[92px] lg:pb-6 lg:short:pt-[84px] lg:short:pb-4"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8 lg:min-h-0 lg:flex-1">
        {/* ---------- Heading + tabs ---------- */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.32em] text-ink-500 uppercase">
              <span className="h-px w-7 bg-ink-950" />
              02 · The menu
            </p>
            <h2
              id="menu-title"
              className="mt-3 font-display text-[2.8rem] leading-[0.95] font-medium text-ink-950 sm:text-6xl lg:text-[3.4rem] lg:short:mt-2 lg:short:text-[2.8rem]"
            >
              Pick your <em className="font-semibold">service</em>
              <span className="text-signal-500">.</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Service categories"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0"
          >
            {MENU_TABS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`menu-tab-${t.id}`}
                aria-selected={i === tab}
                aria-controls="menu-panel"
                tabIndex={i === tab ? 0 : -1}
                onClick={() => setTab(i)}
                onKeyDown={onTabKey}
                className={`group flex shrink-0 flex-col items-start border px-5 py-2.5 text-left transition-colors ${
                  i === tab
                    ? 'border-ink-950 bg-ink-950 text-white'
                    : 'border-ink-100 bg-white text-ink-950 hover:border-ink-950'
                }`}
              >
                <span className="font-display text-[1.45rem] leading-none font-medium">{t.label}</span>
                <span className={`mt-1 text-[10px] tracking-[0.18em] uppercase ${i === tab ? 'text-ink-300' : 'text-ink-500'}`}>
                  from {t.from}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ---------- Cards ---------- */}
        <ul
          key={current.id}
          id="menu-panel"
          role="tabpanel"
          aria-labelledby={`menu-tab-${current.id}`}
          className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:mt-7 lg:min-h-0 lg:flex-1 lg:grid-cols-4 lg:gap-6 lg:short:mt-5"
        >
          {current.items.map((s, i) => (
            <li key={s.name} className="v2-in lg:min-h-0" style={{ animationDelay: `${i * 70}ms` }}>
              <a
                href={`#${SECTION_IDS.booking}`}
                className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink-950"
              >
                {/* Photo */}
                <div className="relative aspect-[4/5] overflow-hidden border border-ink-100 bg-ink-50 lg:aspect-auto lg:min-h-0 lg:flex-1">
                  <img
                    src={menuPhoto(s.photo)}
                    srcSet={menuSrcSet(s.photo)}
                    sizes={MENU_PHOTO_SIZES}
                    alt={s.alt}
                    width="640"
                    height="800"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <span className="absolute top-3 left-3 font-display text-[15px] font-semibold text-ink-950 italic">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {s.tag && (
                    <span
                      className={`absolute top-3 right-3 px-2 py-1 text-[9px] font-semibold tracking-[0.18em] uppercase ${
                        s.tag === 'Bestseller' ? 'bg-signal-500 text-white' : 'bg-ink-950 text-white'
                      }`}
                    >
                      {s.tag}
                    </span>
                  )}
                  {/* Slides up on hover */}
                  <span className="absolute inset-x-0 bottom-0 hidden translate-y-full items-center justify-between bg-ink-950 px-4 py-3 text-[11px] font-medium tracking-[0.2em] text-white uppercase transition-transform duration-300 group-hover:translate-y-0 lg:flex">
                    Book this
                    <IconArrow className="size-4 text-signal-500" />
                  </span>
                </div>

                {/* Info */}
                <div className="pt-4 lg:short:pt-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-[1.3rem] leading-tight font-medium text-ink-950 sm:text-[1.6rem] lg:short:text-[1.4rem]">
                      {s.name}
                    </h3>
                    <span className="shrink-0 font-display text-[1.2rem] font-semibold text-ink-950 sm:text-[1.5rem] lg:short:text-[1.3rem]">
                      {s.price}
                    </span>
                  </div>
                  <p className="mt-1 text-[12.5px] leading-snug text-ink-500 sm:text-[13.5px] lg:short:line-clamp-1">{s.note}</p>
                  <p className="mt-2.5 flex items-center justify-between border-t border-ink-100 pt-2.5 text-[11px] tracking-[0.14em] text-ink-700 uppercase lg:short:mt-2 lg:short:pt-2">
                    <span>{s.time}</span>
                    <span className="flex items-center gap-1.5 text-signal-500 transition-transform group-hover:translate-x-1">
                      Book <IconArrow className="size-3.5" />
                    </span>
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>

        {/* ---------- Footer note ---------- */}
        <div className="mt-10 flex flex-col gap-3 text-[13px] text-ink-500 sm:flex-row sm:items-center sm:justify-between lg:mt-5 lg:short:mt-3">
          <a
            href={whatsappLink(`Hi ${SALON.name}, can you share your full ${current.label.toLowerCase()} menu?`)}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 font-medium text-ink-950"
          >
            <IconWhatsApp className="size-4 text-[#25d366]" />
            See the full {current.label.toLowerCase()} menu on WhatsApp
            <IconArrow className="size-3.5 transition-transform group-hover:translate-x-1" />
          </a>
          <p>All prices incl. GST · Kids under 12: ₹229</p>
        </div>
      </div>
    </section>
  )
}

export default MenuBoard
