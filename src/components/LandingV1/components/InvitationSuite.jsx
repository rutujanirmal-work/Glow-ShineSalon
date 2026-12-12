// Version 1, section 7: "The Invitation Suite". Packages shown as wedding
// invitation cards in three tabs (Bridal, Occasions & Party, Monthly Glow).
// Opening a card lifts its gold envelope flap and slides out a cream
// "invitation" with what's included, the price and two ways to book.
// Fits one screen on desktop.
import { useState } from 'react'
import { SALON, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { PACKAGE_SIZES, PACKAGE_TABS, packageSrcSet } from '../constants/packagesContent'
import { IconWhatsApp } from './V1Icons'

const toNum = (v) => Number(String(v).replace(/,/g, ''))
const saving = (pkg) => (toNum(pkg.worth) - toNum(pkg.price)).toLocaleString('en-IN')

function PackageCard({ pkg, open, onToggle }) {
  const bookText = `Hi ${SALON.fullName}, I'd like to book the ${pkg.name} package (from ₹${pkg.price}${pkg.unit ? ` ${pkg.unit}` : ''}). Please share available dates.`
  return (
    <article className="relative flex h-full min-h-0 w-[78vw] max-w-[340px] shrink-0 snap-center flex-col overflow-hidden rounded-[22px] border border-gold-300/40 bg-noir-900 p-2 [perspective:1200px] sm:w-[300px] lg:grid lg:w-auto lg:max-w-none lg:grid-cols-[44%_1fr] lg:gap-1">
      {/* Gold double rule, like an invitation border */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-[5px] z-10 rounded-[18px] border border-gold-300/20" />

      {/* Closed: photo + name */}
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-[16px] lg:h-full">
        <img
          src={`/v1/packages/${pkg.slug}-560.webp`}
          srcSet={packageSrcSet(pkg.slug)}
          sizes={PACKAGE_SIZES}
          alt={pkg.alt}
          width="560"
          height="700"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover object-top"
        />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-noir-900 to-transparent lg:h-1/4 lg:from-noir-900/60" />
        {pkg.badge && (
          <span className="absolute top-2.5 left-2.5 flex size-[58px] rotate-[-10deg] flex-col items-center justify-center rounded-full border-2 border-gold-100/70 bg-[radial-gradient(circle_at_35%_30%,#f6dfa6,#b98a3e_75%)] text-center text-[9.5px] leading-[1.15] font-semibold tracking-[0.12em] text-noir-950 uppercase shadow-[0_6px_16px_rgb(0_0_0/0.45)]">
            {pkg.badge.split(' ').map((w) => (
              <span key={w} className="block">
                {w}
              </span>
            ))}
          </span>
        )}
      </div>
      <div className="relative flex flex-col px-3 pt-3 pb-2 text-center lg:justify-center lg:px-3 lg:py-3 lg:text-left">
        <p className="text-[10px] tracking-[0.22em] whitespace-nowrap text-gold-300 uppercase">{pkg.meta}</p>
        <h3 className="mt-1 font-display text-[1.65rem] leading-tight lg:text-[1.75rem] short:lg:text-[1.5rem]">{pkg.name}</h3>
        <p className="mt-0.5 truncate text-[13px] text-cream-300 lg:mt-1.5 lg:line-clamp-2 lg:whitespace-normal">{pkg.tagline}</p>
        <div className="mt-2.5 flex items-center justify-between gap-3 border-t border-cream-50/10 pt-2.5 lg:mt-4 lg:flex-col lg:items-stretch lg:pt-3 short:lg:mt-3 short:lg:pt-2.5">
          <p className="text-left leading-none">
            <span className="block text-[10px] tracking-[0.2em] text-cream-300 uppercase">From</span>
            <span className="font-display text-[1.5rem] text-gold-100">₹{pkg.price}</span>
            {pkg.unit && <span className="ml-1 text-xs text-cream-300">{pkg.unit}</span>}
          </p>
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            className="h-10 rounded-full border border-gold-300/60 px-4 text-[13px] text-gold-100 transition-colors hover:bg-gold-400/15 lg:w-full"
          >
            See what’s inside
          </button>
        </div>
      </div>

      {/* Open: the gold flap lifts and the cream invitation slides up */}
      <div aria-hidden={!open} inert={!open} className={`absolute inset-0 z-20 ${open ? '' : 'pointer-events-none'}`}>
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-[34%] origin-top bg-gradient-to-b from-gold-300 to-gold-600 [clip-path:polygon(0_0,100%_0,100%_18%,50%_100%,0_18%)] transition-[transform,opacity] duration-500 ease-out [backface-visibility:hidden] ${
            open ? 'opacity-100 [transform:rotateX(180deg)]' : 'opacity-0 [transform:rotateX(0deg)]'
          }`}
        />
        <div
          className={`invite-paper absolute inset-x-2 bottom-2 top-6 flex flex-col rounded-[16px] p-4 short:lg:top-2 short:lg:p-3 text-noir-950 shadow-[0_-12px_30px_rgb(0_0_0/0.35)] transition-transform duration-500 ease-out ${
            open ? 'translate-y-0 delay-150' : 'translate-y-[110%]'
          }`}
        >
          {/* Gold double frame with corner diamonds, like a printed card */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-[11px] border border-gold-600/45" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-[11px] rounded-[9px] border border-gold-600/20" />
          {['top-[5px] left-[5px]', 'top-[5px] right-[5px]', 'bottom-[5px] left-[5px]', 'bottom-[5px] right-[5px]'].map((pos) => (
            <span key={pos} aria-hidden="true" className={`pointer-events-none absolute ${pos} size-2 rotate-45 bg-gold-600`} />
          ))}

          <button
            type="button"
            onClick={onToggle}
            aria-label={`Close ${pkg.name}`}
            className="absolute top-4 right-4 z-10 grid size-8 place-items-center rounded-full text-noir-950/55 transition-colors hover:bg-noir-950/5 hover:text-noir-950"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="size-3.5">
              <path d="m4 4 8 8M12 4l-8 8" strokeLinecap="round" />
            </svg>
          </button>

          <div className="relative flex min-h-0 flex-1 flex-col px-2.5 pt-2.5 pb-1 short:lg:pt-1.5">
            {/* Header: the look, the name and the length */}
            <div className="flex items-center gap-3 pr-7">
              <img
                src={`/v1/packages/${pkg.slug}-320.webp`}
                alt=""
                width="320"
                height="400"
                loading="lazy"
                decoding="async"
                className="size-14 shrink-0 rounded-full short:lg:size-10 object-cover object-top ring-2 ring-gold-400 ring-offset-2 ring-offset-cream-50 short:lg:size-12"
              />
              <div className="min-w-0">
                <p className="text-[9.5px] tracking-[0.3em] text-gold-600 uppercase">You are invited to</p>
                <p className="truncate font-display text-[1.45rem] leading-tight font-semibold short:lg:text-[1.3rem]">{pkg.name}</p>
                <p className="mt-0.5 text-[11px] text-noir-950/60 short:lg:hidden">{pkg.meta}</p>
              </div>
            </div>

            <p aria-hidden="true" className="mt-3 flex items-center gap-2 text-[11px] text-gold-600 short:lg:mt-1.5">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-600/60" />
              <span className="tracking-[0.3em] uppercase">What’s included</span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-600/60" />
            </p>

            <ol className="mt-1 flex min-h-0 flex-1 flex-col justify-evenly overflow-y-auto">
              {pkg.includes.map((item, i) => (
                <li key={item} className="flex items-baseline gap-3 border-b border-dashed border-gold-600/25 py-1 text-[13.5px] leading-snug last:border-0 short:lg:py-[3px] short:lg:text-[12.5px]">
                  <span className="w-5 shrink-0 font-display text-[15px] font-semibold text-gold-600 italic">{String(i + 1).padStart(2, '0')}</span>
                  {item}
                </li>
              ))}
            </ol>

            {/* Price, with what it would cost service by service */}
            <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-noir-950 px-3.5 py-2 text-cream-50 short:lg:mt-1.5 short:lg:py-1.5">
              <p className="leading-none">
                <span className="block text-[9px] tracking-[0.25em] text-gold-300 uppercase">Starting from</span>
                <span className="font-display text-[1.6rem] text-gold-100 short:lg:text-[1.4rem]">₹{pkg.price}</span>
                {pkg.unit && <span className="ml-1 text-[11px] text-cream-300">{pkg.unit}</span>}
              </p>
              {pkg.worth && (
                <p className="text-right leading-tight">
                  <span className="block text-[11px] text-cream-300">
                    Worth <s>₹{pkg.worth}</s>
                  </span>
                  <span className="mt-1 inline-block rounded-full bg-gold-400 px-2 py-0.5 text-[10.5px] font-semibold text-noir-950">Save ₹{saving(pkg)}</span>
                </p>
              )}
            </div>

            <div className="mt-2 grid grid-cols-2 gap-2 short:lg:mt-1.5">
              <a
                href={whatsappLink(bookText)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-gold-300 to-gold-400 text-[13px] font-semibold text-noir-950 shadow-[0_4px_12px_rgb(185_138_62/0.35)] transition-[filter] hover:brightness-105"
              >
                <IconWhatsApp className="size-4" />
                Book this
              </a>
              <a href={`#${SECTION_IDS.booking}`} className="flex h-10 items-center justify-center rounded-full border border-noir-950/30 text-[13px] font-medium transition-colors hover:border-noir-950 hover:bg-noir-950/5">
                Get exact quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

function InvitationSuite() {
  const [tab, setTab] = useState(PACKAGE_TABS[0].key)
  const [open, setOpen] = useState(null)
  const current = PACKAGE_TABS.find((t) => t.key === tab)

  const pickTab = (key) => {
    setTab(key)
    setOpen(null)
  }

  return (
    <section
      id={SECTION_IDS.packages}
      aria-labelledby="packages-title"
      className="relative overflow-clip bg-noir-950 py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[84px] lg:pb-6"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_50%_100%,rgb(217_173_98/0.1),transparent_70%)]" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8 lg:min-h-0 lg:flex-1 lg:px-10">
        {/* Heading: a big outline numeral with the title over it */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-end gap-4 lg:gap-5">
            <span
              aria-hidden="true"
              className="font-display text-[5.5rem] leading-[0.8] font-light text-transparent [-webkit-text-stroke:1px_rgb(217_173_98/0.55)] select-none lg:text-[7rem] short:lg:text-[5.5rem]"
            >
              07
            </span>
            <div className="border-l border-gold-300/30 pl-4 lg:pl-5">
              <p className="text-[11px] tracking-[0.42em] text-gold-300 uppercase">The invitation suite</p>
              <h2 id="packages-title" className="mt-2 font-display text-[2.2rem] leading-[0.95] font-medium sm:text-5xl lg:text-[3rem] short:lg:text-[2.5rem]">
                Packages made <em className="text-foil block font-semibold sm:inline">for your big days</em>
              </h2>
            </div>
          </div>

          <div role="tablist" aria-label="Package type" className="flex w-max max-w-full gap-1 overflow-x-auto rounded-full border border-cream-50/15 p-1 [scrollbar-width:none]">
            {PACKAGE_TABS.map((t) => {
              const on = t.key === tab
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => pickTab(t.key)}
                  className={`h-10 shrink-0 rounded-full px-4 text-[13px] whitespace-nowrap transition-colors sm:px-5 ${
                    on ? 'bg-gold-400 font-medium text-noir-950' : 'text-cream-300 hover:text-cream-50'
                  }`}
                >
                  {t.label}
                </button>
              )
            })}
          </div>
        </div>

        <div
          key={tab}
          role="tabpanel"
          aria-label={current.label}
          className="rise -mx-5 mt-8 flex h-[520px] snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-6 lg:grid lg:h-auto lg:min-h-0 lg:flex-1 lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0 short:lg:mt-4"
        >
          {current.packages.map((p) => (
            <PackageCard key={p.slug} pkg={p} open={open === p.slug} onToggle={() => setOpen(open === p.slug ? null : p.slug)} />
          ))}
        </div>

        <p className="mt-4 text-center text-[11px] text-cream-300 short:lg:mt-2.5">
          Prices are a starting point. We’ll confirm yours after a quick chat, with no hidden extras.
        </p>
      </div>
    </section>
  )
}

export default InvitationSuite
