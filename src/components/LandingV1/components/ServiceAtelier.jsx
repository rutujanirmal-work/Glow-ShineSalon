// Version 1, section 2: "The Glow Menu". On desktop the whole section fits
// one screen: a menu-card column (title + vertical category list), a slim
// photo, and the service list with a built-in "Your ritual" bar. Each
// service can be added to the ritual, which books on WhatsApp in one tap.
// On phones the parts stack in the same order.
import { useState } from 'react'
import { SALON, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import {
  SERVICE_CATEGORIES,
  SERVICE_SIZES,
  formatMins,
  formatPrice,
  serviceSrcSet,
} from '../constants/servicesContent'
import { IconArrow, IconWhatsApp } from './V1Icons'

function IconPlus({ on, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
      {on ? (
        <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M12 5v14M5 12h14" strokeLinecap="round" />
      )}
    </svg>
  )
}

const ALL = SERVICE_CATEGORIES.flatMap((c) =>
  c.services.map((s) => ({ ...s, key: `${c.slug}.${s.id}` })),
)

function ServiceAtelier() {
  const [active, setActive] = useState(0)
  const [picked, setPicked] = useState([]) // service keys
  const cat = SERVICE_CATEGORIES[active]

  const toggle = (key) =>
    setPicked((p) => (p.includes(key) ? p.filter((k) => k !== key) : [...p, key]))

  const chosen = ALL.filter((s) => picked.includes(s.key))
  const totalMins = chosen.reduce((t, s) => t + s.mins, 0)
  const totalPrice = chosen.reduce((t, s) => t + s.price, 0)
  const bookText = `Hi ${SALON.fullName}, I'd like to book: ${chosen.map((s) => s.name).join(', ')}.`

  const onTabKey = (e) => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
    if (!(e.key in keys)) return
    e.preventDefault()
    const n = SERVICE_CATEGORIES.length
    const next = (active + keys[e.key] + n) % n
    setActive(next)
    e.currentTarget.parentElement.children[next]?.focus()
  }

  return (
    <section
      id={SECTION_IDS.services}
      aria-labelledby="services-title"
      className="relative bg-noir-900 py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[88px] lg:pb-8"
    >
      {/* two faint gold washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_0%_100%,rgb(217_173_98/0.07),transparent_45%),radial-gradient(ellipse_at_100%_0%,rgb(217_154_140/0.06),transparent_40%)]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:min-h-0 lg:flex-1 lg:grid-cols-[250px_minmax(0,0.75fr)_minmax(0,1.5fr)] lg:gap-8 xl:grid-cols-[270px_minmax(0,0.75fr)_minmax(0,1.5fr)] xl:gap-10">
        {/* ---------- Menu card: title + categories ---------- */}
        <div className="flex flex-col lg:min-h-0">
          <div className="border-b border-gold-400/25 pb-5">
            <p className="text-[10.5px] font-medium tracking-[0.45em] text-gold-400 uppercase">
              Glow &amp; Shine · Est. 2013
            </p>
            <h2 id="services-title" className="mt-3 leading-none">
              <span className="block font-sans text-[13px] font-light tracking-[0.5em] text-cream-300 uppercase">
                The
              </span>
              <span className="mt-1 block font-display text-[3.4rem] font-semibold tracking-tight text-cream-50 xl:text-[3.8rem]">
                Glow Menu
              </span>
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-cream-300">
              Pick a studio, tap <span className="font-semibold text-gold-300">+</span> on what you love.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Service categories"
            aria-orientation="vertical"
            className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:mt-5 lg:flex lg:flex-col lg:gap-1.5"
          >
            {SERVICE_CATEGORIES.map((c, i) => {
              const on = i === active
              const count = c.services.filter((s) => picked.includes(`${c.slug}.${s.id}`)).length
              return (
                <button
                  key={c.slug}
                  id={`svc-tab-${c.slug}`}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="svc-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={onTabKey}
                  className={`group relative flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-300 lg:py-3 ${
                    on
                      ? 'border-gold-400/60 bg-gradient-to-r from-gold-400/18 to-gold-400/5 text-cream-50'
                      : 'border-transparent text-cream-300 hover:border-cream-50/10 hover:bg-cream-50/[0.03] hover:text-cream-50'
                  }`}
                >
                  <span className={`font-display text-sm tabular-nums ${on ? 'text-gold-300' : 'text-gold-400/50'}`}>
                    0{i + 1}
                  </span>
                  <span className="flex-1 font-display text-[1.4rem] leading-none font-medium">{c.label}</span>
                  {count > 0 ? (
                    <span className="grid size-5 place-items-center rounded-full bg-gold-400 text-[10px] font-bold text-noir-950">
                      {count}
                    </span>
                  ) : (
                    <IconArrow
                      className={`hidden size-4 transition-all duration-300 lg:block ${
                        on
                          ? 'translate-x-0 text-gold-300 opacity-100'
                          : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'
                      }`}
                    />
                  )}
                </button>
              )
            })}
          </div>

          <p className="mt-auto hidden pt-5 text-[11px] leading-relaxed tracking-wide text-cream-300/70 lg:block">
            All prices are starting prices. Final quote after a free consultation.
          </p>
        </div>

        {/* ---------- Photo (arch window) ---------- */}
        <div className="relative aspect-[16/10] rounded-[24px] border border-gold-400/25 bg-noir-800 p-1.5 sm:aspect-[16/8] lg:aspect-auto lg:min-h-0 lg:rounded-t-[999px]">
          <div className="relative h-full overflow-hidden rounded-[18px] lg:rounded-t-[999px]">
            {SERVICE_CATEGORIES.map((c, i) => (
              <img
                key={c.slug}
                src={`/v1/services/${c.slug}-800.webp`}
                srcSet={serviceSrcSet(c.slug)}
                sizes={SERVICE_SIZES}
                alt={i === active ? c.alt : ''}
                aria-hidden={i !== active}
                loading="lazy"
                decoding="async"
                width="800"
                height="1000"
                className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[900ms] ease-out ${
                  i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-noir-950/85 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-center">
              <p className="font-display text-2xl font-semibold text-cream-50">{cat.title}</p>
              <p className="mt-1 text-[10.5px] tracking-[0.28em] text-gold-300 uppercase">
                from {formatPrice(Math.min(...cat.services.map((s) => s.price)))}
              </p>
            </div>
          </div>
        </div>

        {/* ---------- Service list + ritual bar ---------- */}
        <div
          id="svc-panel"
          role="tabpanel"
          aria-labelledby={`svc-tab-${cat.slug}`}
          className="flex flex-col lg:min-h-0"
        >
          <div className="flex items-end justify-between gap-4 border-b border-cream-50/10 pb-3">
            <p className="text-[11px] tracking-[0.3em] text-gold-300 uppercase">{cat.title}</p>
            <p className="hidden max-w-[60%] truncate text-right text-[12.5px] text-cream-300 xl:block">{cat.blurb}</p>
          </div>

          <ul
            key={cat.slug}
            className="flex flex-col divide-y divide-cream-50/[0.07] lg:min-h-0 lg:flex-1 lg:justify-evenly"
          >
            {cat.services.map((s, i) => {
              const key = `${cat.slug}.${s.id}`
              const on = picked.includes(key)
              return (
                <li
                  key={key}
                  className="rise group"
                  style={{ animationDelay: `${i * 60}ms`, animationDuration: '0.55s' }}
                >
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(key)}
                    className="relative flex w-full items-center gap-4 py-3.5 text-left lg:py-2"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-1 -inset-x-3 rounded-xl bg-gradient-to-r from-gold-400/12 to-transparent transition-opacity duration-300 ${
                        on ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    />
                    <span className="relative min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span className="font-display text-[1.3rem] leading-tight font-medium text-cream-50 xl:text-[1.45rem]">
                          {s.name}
                        </span>
                        {s.tag && (
                          <span className="rounded-full border border-gold-400/40 bg-gold-400/10 px-2 py-px text-[9.5px] tracking-[0.16em] text-gold-300 uppercase">
                            {s.tag}
                          </span>
                        )}
                      </span>
                      <span className="mt-0.5 block truncate text-[12.5px] text-cream-300">{s.note}</span>
                    </span>
                    <span className="relative shrink-0 text-right">
                      <span className="block font-display text-lg font-semibold text-gold-300 xl:text-xl">
                        {formatPrice(s.price)}
                      </span>
                      <span className="block text-[10.5px] tracking-[0.12em] text-cream-300 uppercase">
                        {s.label ?? formatMins(s.mins)}
                      </span>
                    </span>
                    <span
                      className={`relative grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        on
                          ? 'border-gold-300 bg-gold-400 text-noir-950'
                          : 'border-cream-50/20 text-cream-50 group-hover:border-gold-400 group-hover:text-gold-300'
                      }`}
                    >
                      <IconPlus on={on} className="size-4" />
                      <span className="sr-only">{on ? 'Remove from ritual' : 'Add to ritual'}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          {/* Your ritual: always in place (no layout jump), fills in as services are added */}
          <div
            aria-live="polite"
            className={`mt-4 flex items-center gap-3 rounded-2xl border p-2.5 pl-5 transition-colors duration-500 max-lg:sticky max-lg:bottom-3 max-lg:z-20 max-lg:backdrop-blur-xl ${
              chosen.length ? 'border-gold-400/40 bg-noir-950/90' : 'border-dashed border-cream-50/15 bg-noir-950/60'
            }`}
          >
            <div className="min-w-0 flex-1">
              {chosen.length ? (
                <>
                  <p className="text-[10.5px] tracking-[0.26em] text-gold-300 uppercase">
                    Your ritual · {chosen.length} {chosen.length === 1 ? 'service' : 'services'}
                  </p>
                  <p className="truncate text-sm text-cream-300">
                    <span className="font-display text-lg text-cream-50">{formatMins(totalMins)}</span>
                    <span className="mx-2 text-cream-50/30">·</span>
                    from <span className="font-display text-lg text-gold-300">{formatPrice(totalPrice)}</span>
                  </p>
                </>
              ) : (
                <p className="text-[13px] text-cream-300">
                  <span className="text-gold-300">Your ritual</span> is empty: tap + to add services.
                </p>
              )}
            </div>
            {chosen.length > 0 && (
              <button
                type="button"
                onClick={() => setPicked([])}
                className="hidden h-10 px-2 text-[11px] tracking-[0.14em] text-cream-300 uppercase transition-colors hover:text-cream-50 sm:block"
              >
                Clear
              </button>
            )}
            <a
              href={whatsappLink(bookText)}
              target="_blank"
              rel="noreferrer"
              aria-disabled={!chosen.length}
              tabIndex={chosen.length ? 0 : -1}
              className={`group inline-flex h-11 shrink-0 items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all ${
                chosen.length
                  ? 'bg-gradient-to-r from-gold-600 via-gold-300 to-gold-400 text-noir-950'
                  : 'pointer-events-none bg-cream-50/5 text-cream-300/50'
              }`}
            >
              <IconWhatsApp className="size-4" />
              Book ritual
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServiceAtelier
