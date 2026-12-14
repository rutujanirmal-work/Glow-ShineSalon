// Version 2, section 7: "The Punch Card". Memberships as barbershop loyalty
// cards. Each card has six holes: the first five get punched one by one
// (scissors stamp), the sixth lights up red as the free visit. The cards
// punch themselves the first time the section shows; clicking a card plays
// it again. Under each card: price, what you save and a WhatsApp button.
import { useEffect, useRef, useState } from 'react'
import { SALON, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { PUNCH_CARDS, PUNCH_HOLES, perVisitOf, rupees, savingOf } from '../constants/punchContent'
import { IconArrow } from './V2Icons'

const STEP_MS = 260

function IconScissors(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true" {...props}>
      <circle cx="6" cy="6.5" r="2.6" />
      <circle cx="6" cy="17.5" r="2.6" />
      <path d="M8.2 8 20 17.5M8.2 16 20 6.5" />
    </svg>
  )
}

function Card({ card, punched, onReplay }) {
  const dark = card.featured
  return (
    <button
      type="button"
      onClick={onReplay}
      aria-label={`${card.name}: five ${card.visit.toLowerCase()} visits, the sixth free. Play the punch again`}
      className={`group relative flex aspect-[1.62] w-full flex-col justify-start overflow-hidden p-5 text-left lg:short:aspect-[2.15] transition-transform duration-500 hover:-translate-y-1 lg:short:p-4 ${
        dark
          ? 'bg-ink-950 text-white shadow-[0_30px_50px_-28px_rgb(0_0_0/0.6)]'
          : 'border border-ink-100 bg-white text-ink-950 shadow-[0_24px_40px_-30px_rgb(0_0_0/0.35)]'
      }`}
    >
      {/* Top line */}
      <span className="flex items-start justify-between">
        <span className="font-display text-[1.05rem] leading-none">
          Glow <em className="text-signal-500">&amp;</em> Shine
        </span>
        <span className={`text-[9px] tracking-[0.2em] uppercase ${dark ? 'text-white/50' : 'text-ink-500'}`}>No. {card.number}</span>
      </span>
      <span className="mt-1.5 block font-display text-[1.9rem] leading-none font-medium italic lg:short:text-[1.6rem]">{card.name}</span>

      {/* Holes */}
      <span className="absolute inset-x-5 bottom-11 flex justify-between lg:short:inset-x-4 lg:short:bottom-9">
        {Array.from({ length: PUNCH_HOLES }, (_, i) => {
          const free = i === PUNCH_HOLES - 1
          const on = i < punched
          return (
            <span
              key={i}
              className={`relative grid size-[clamp(30px,2.6vw,40px)] place-items-center rounded-full border transition-[background-color,border-color,color,scale] duration-300 ${
                free
                  ? on
                    ? 'scale-110 border-signal-500 bg-signal-500 text-white'
                    : 'border-signal-500 border-dashed text-signal-500'
                  : on
                    ? dark
                      ? 'border-white bg-white text-ink-950'
                      : 'border-ink-950 bg-ink-950 text-white'
                    : dark
                      ? 'border-white/30 border-dashed text-transparent'
                      : 'border-ink-300 border-dashed text-transparent'
              }`}
            >
              {free ? (
                <span className="text-[8px] font-medium tracking-[0.1em] uppercase">Free</span>
              ) : (
                <IconScissors className={`size-[45%] transition-transform duration-300 ${on ? 'scale-100 -rotate-12' : 'scale-0'}`} />
              )}
              {free && on && <span className="absolute inset-0 animate-ping rounded-full bg-signal-500/40 [animation-iteration-count:2]" />}
            </span>
          )
        })}
      </span>

      {/* Bottom line */}
      <span className={`absolute inset-x-5 bottom-4 flex justify-between text-[9px] tracking-[0.18em] uppercase lg:short:inset-x-4 lg:short:bottom-3 ${dark ? 'text-white/50' : 'text-ink-500'}`}>
        <span>5 × {card.visit}</span>
        <span>6th on us</span>
      </span>
    </button>
  )
}

function PunchCards() {
  const ref = useRef(null)
  const [punched, setPunched] = useState(() => PUNCH_CARDS.map(() => 0))
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const timers = useRef([])

  // Punch a card from empty to full, one hole at a time.
  const run = (idx, delay = 0) => {
    if (reduced) {
      setPunched((p) => p.map((v, i) => (i === idx ? PUNCH_HOLES : v)))
      return
    }
    setPunched((p) => p.map((v, i) => (i === idx ? 0 : v)))
    for (let k = 1; k <= PUNCH_HOLES; k++) {
      timers.current.push(
        setTimeout(() => setPunched((p) => p.map((v, i) => (i === idx ? k : v))), delay + k * STEP_MS + (k === PUNCH_HOLES ? 200 : 0)),
      )
    }
  }

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        PUNCH_CARDS.forEach((_, i) => run(i, 300 + i * 350))
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    const t = timers.current
    return () => {
      io.disconnect()
      t.forEach(clearTimeout)
    }
    // run only reads stable refs and state setters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section
      ref={ref}
      id={SECTION_IDS.packages}
      aria-labelledby="punch-title"
      className="relative bg-ink-50 py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[92px] lg:pb-8 lg:short:pt-[84px] lg:short:pb-5"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8 lg:min-h-0 lg:flex-1">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.32em] text-ink-500 uppercase">
              <span className="h-px w-7 bg-ink-950" />
              07 · Memberships
            </p>
            <h2
              id="punch-title"
              className="mt-3 font-display text-[2.7rem] leading-[0.95] font-medium text-ink-950 sm:text-6xl lg:text-[3.3rem] lg:short:mt-2 lg:short:text-[2.7rem]"
            >
              Five visits. The <em className="font-semibold">sixth</em> is ours<span className="text-signal-500">.</span>
            </h2>
          </div>
          <p className="max-w-xs text-[13px] leading-relaxed text-ink-500">
            Old-school loyalty, done properly. Share a card with your brother or dad, it works for anyone.
          </p>
        </div>

        <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6 lg:mt-9 lg:gap-8 lg:short:mt-5">
          {PUNCH_CARDS.map((c, i) => (
            <li key={c.id} className="flex flex-col">
              <Card card={c} punched={punched[i]} onReplay={() => run(i)} />

              {/* Without the card vs with it, so the saving is easy to check */}
              <dl className="mt-5 border-y border-ink-100 text-[13px] lg:short:mt-4">
                <div className="flex items-baseline justify-between gap-3 py-2.5 lg:short:py-2">
                  <dt className="text-ink-500">
                    Without card <span className="text-ink-300">·</span> 6 × {rupees(c.each)}
                  </dt>
                  <dd className="font-display text-[1.35rem] leading-none text-ink-500 line-through decoration-signal-500/70">
                    {rupees(c.each * PUNCH_HOLES)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3 border-t border-dashed border-ink-100 py-2.5 lg:short:py-2">
                  <dt className="text-ink-950">
                    With card <span className="text-ink-300">·</span> {rupees(perVisitOf(c))} a visit
                  </dt>
                  <dd className="font-display text-[2rem] leading-none font-medium text-ink-950 lg:short:text-[1.75rem]">{rupees(c.price)}</dd>
                </div>
              </dl>
              <p className="mt-3 flex items-center justify-between text-[11px] tracking-[0.14em] text-ink-500 uppercase">
                5 paid + 1 free
                <span className="bg-signal-500 px-2.5 py-1 font-medium tracking-[0.12em] text-white">You save {rupees(savingOf(c))}</span>
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-ink-100 pt-4 text-[13px] text-ink-700 lg:short:hidden">
                {c.perks.map((p) => (
                  <li key={p} className="flex items-center gap-2.5">
                    <span className="h-px w-3 bg-ink-950" />
                    {p}
                  </li>
                ))}
              </ul>

              <a
                href={whatsappLink(`Hi ${SALON.name}, I'd like the ${c.name} punch card (${rupees(c.price)}).`)}
                target="_blank"
                rel="noreferrer"
                className={`group mt-5 inline-flex h-12 items-center justify-center gap-3 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors lg:short:mt-4 lg:short:h-11 ${
                  c.featured
                    ? 'bg-ink-950 text-white hover:bg-signal-500'
                    : 'border border-ink-950 text-ink-950 hover:bg-ink-950 hover:text-white'
                }`}
              >
                Get this card
                <IconArrow className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default PunchCards
