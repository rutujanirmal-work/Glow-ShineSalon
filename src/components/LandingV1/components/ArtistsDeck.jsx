// Version 1, section 4: "The Hands Behind the Glow". Artists sit in a fanned
// card deck: tap a side card to bring it forward, tap the front card to flip
// it to their signature work. A two-question "Find your artist" quiz picks
// the right artist and deals her to the front. Fits one screen on desktop.
import { useEffect, useRef, useState } from 'react'
import { SALON, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { ARTISTS, ARTIST_SIZES, QUIZ, artistSrcSet, matchArtist } from '../constants/artistsContent'
import { IconArrow, IconWhatsApp } from './V1Icons'

const N = ARTISTS.length

// Position of card i relative to the front card: -2 … 2, wrapping around.
const offsetOf = (i, active) => ((i - active + N + 2) % N) - 2

const FAN = {
  0: { x: 0, r: 0, s: 1, o: 1 },
  1: { x: 30, r: 6, s: 0.88, o: 0.9 },
  // Only three cards show at once; the other two wait hidden behind the front card.
  2: { x: 0, r: 0, s: 0.72, o: 0 },
}

function IconFlip(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
      <path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7M20 4v4.7h-4.7M20 12a8 8 0 0 1-13.7 5.6L4 15.3M4 20v-4.7h4.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ArtistsDeck() {
  const [active, setActive] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [answers, setAnswers] = useState({})
  const [match, setMatch] = useState(null)
  const [seen, setSeen] = useState(false)
  const sectionRef = useRef(null)
  const swipeRef = useRef({ x: 0, moved: false })
  const artist = ARTISTS[active]

  // Signature underline writes itself once the section is in view.
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const go = (i) => {
    setActive(((i % N) + N) % N)
    setFlipped(false)
  }

  const onCard = (i) => {
    if (swipeRef.current.moved) return
    if (i === active) setFlipped((f) => !f)
    else go(i)
  }

  const answer = (key, value) => {
    const next = { ...answers, [key]: value }
    setAnswers(next)
    if (next.occasion && next.concern) {
      const m = matchArtist(next)
      setMatch(m)
      go(m)
    }
  }

  const resetQuiz = () => {
    setAnswers({})
    setMatch(null)
  }

  const onPointerDown = (e) => {
    swipeRef.current = { x: e.clientX, moved: false }
  }
  const onPointerUp = (e) => {
    const dx = e.clientX - swipeRef.current.x
    if (Math.abs(dx) > 40) {
      swipeRef.current.moved = true
      go(active + (dx < 0 ? 1 : -1))
    }
  }

  const onKey = (e) => {
    if (e.key === 'ArrowRight') go(active + 1)
    else if (e.key === 'ArrowLeft') go(active - 1)
    else return
    e.preventDefault()
  }

  const bookText = `Hi ${SALON.fullName}, I'd like to book an appointment with ${artist.name} (${artist.role}).`

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.artists}
      aria-labelledby="artists-title"
      className="relative overflow-hidden bg-noir-900 py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[84px] lg:pb-6"
    >
      <div aria-hidden="true" className="pointer-events-none absolute top-1/3 left-1/2 size-[720px] -translate-x-1/2 rounded-full bg-gold-400/[0.06] blur-[120px]" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8 lg:min-h-0 lg:flex-1">
        {/* Heading: centred, with a gold signature that writes itself */}
        <div className="text-center">
          <p className="text-[11px] tracking-[0.38em] text-gold-300 uppercase">04 · The Artists</p>
          <h2 id="artists-title" className="mt-2 font-display text-[2.6rem] leading-[1.02] font-medium sm:text-6xl lg:text-[3.4rem] short:lg:text-[3rem]">
            The hands behind <em className="text-foil font-semibold">the glow</em>
          </h2>
          <svg viewBox="0 0 360 40" className="mx-auto -mt-1 h-6 w-56 sm:w-72" fill="none" aria-hidden="true">
            <path
              d="M6 28c22-14 44-20 60-8 10 8-4 16 6 12 18-8 30-26 46-20 12 5 2 18 14 14 22-8 40-22 62-16 16 4 6 16 22 12 26-6 56-20 86-14 20 4 34 2 52-6"
              pathLength="1"
              stroke="url(#sig-gold)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="1"
              strokeDashoffset={seen ? 0 : 1}
              className="transition-[stroke-dashoffset] delay-300 duration-[1800ms] ease-out"
            />
            <defs>
              <linearGradient id="sig-gold" x1="0" x2="1">
                <stop offset="0" stopColor="#a57b36" />
                <stop offset="0.5" stopColor="#f6dfa6" />
                <stop offset="1" stopColor="#d9ad62" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="mt-6 grid gap-8 lg:mt-3 lg:min-h-0 lg:flex-1 short:lg:mt-1 lg:grid-cols-[260px_minmax(0,1fr)_280px] lg:gap-8 xl:grid-cols-[280px_minmax(0,1fr)_300px]">
          {/* Find your artist */}
          <div className="rounded-3xl border border-cream-50/10 bg-noir-950/60 p-5 lg:self-center short:lg:p-4">
            <p className="font-display text-2xl leading-tight">Find your artist</p>
            <p className="mt-1 text-[13px] text-cream-300">Two taps. We'll match the right hands.</p>
            {QUIZ.map((q) => (
              <fieldset key={q.key} className="mt-4 short:lg:mt-3">
                <legend className="text-[11px] tracking-[0.2em] text-gold-300 uppercase">{q.question}</legend>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {q.options.map((o) => {
                    const on = answers[q.key] === o.value
                    return (
                      <button
                        key={o.value}
                        type="button"
                        aria-pressed={on}
                        onClick={() => answer(q.key, o.value)}
                        className={`h-9 rounded-full border px-3 text-[13px] short:lg:h-8 transition-colors ${
                          on
                            ? 'border-gold-400 bg-gold-400 font-medium text-noir-950'
                            : 'border-cream-50/15 text-cream-50 hover:border-gold-400/50'
                        }`}
                      >
                        {o.label}
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            ))}
            <div aria-live="polite" className="mt-4 min-h-[52px] rounded-2xl border border-dashed border-gold-400/30 px-4 py-2.5 short:lg:mt-3 short:lg:min-h-0 short:lg:py-2">
              {match === null ? (
                <p className="text-[13px] leading-snug text-cream-300">Your match appears here, and steps to the front of the deck.</p>
              ) : (
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] leading-snug">
                    <span className="text-gold-300">Your match:</span> {ARTISTS[match].name}, {ARTISTS[match].role}
                  </p>
                  <button type="button" onClick={resetQuiz} className="shrink-0 text-[11px] tracking-[0.16em] text-cream-300 uppercase underline-offset-4 hover:text-gold-300 hover:underline">
                    Redo
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* The deck */}
          <div className="flex flex-col lg:min-h-0">
            <div
              role="group"
              aria-roledescription="carousel"
              aria-label="Our artists"
              tabIndex={0}
              onKeyDown={onKey}
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              className="relative h-[400px] touch-pan-y outline-none select-none sm:h-[460px] lg:h-auto lg:min-h-0 lg:flex-1"
            >
              {ARTISTS.map((a, i) => {
                const d = offsetOf(i, active)
                const f = FAN[Math.abs(d)]
                const sign = Math.sign(d)
                const on = d === 0
                return (
                  <button
                    key={a.slug}
                    type="button"
                    onClick={() => onCard(i)}
                    aria-label={on ? `${a.name}, ${a.role}. ${flipped ? 'Show portrait' : 'Show signature work'}` : `Show ${a.name}, ${a.role}`}
                    aria-current={on || undefined}
                    tabIndex={on ? 0 : -1}
                    aria-hidden={Math.abs(d) === 2 || undefined}
                    style={{
                      transform: `translate(-50%, -50%) translateX(${sign * f.x}%) rotate(${sign * f.r}deg) scale(${f.s})`,
                      zIndex: 10 - Math.abs(d) * 2,
                      opacity: f.o,
                      pointerEvents: Math.abs(d) === 2 ? 'none' : undefined,
                    }}
                    className="absolute top-1/2 left-1/2 aspect-[4/5] h-full max-h-[440px] [perspective:1400px] transition-[transform,opacity] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
                  >
                    <span
                      className="relative block size-full transition-transform duration-700 [transform-style:preserve-3d]"
                      style={{ transform: on && flipped ? 'rotateY(180deg)' : 'none' }}
                    >
                      {/* Front: portrait */}
                      <span className={`absolute inset-0 overflow-hidden rounded-[24px] border bg-noir-800 [backface-visibility:hidden] ${on ? 'border-gold-400/50 shadow-[0_30px_70px_-25px_rgb(0_0_0/0.9)]' : 'border-cream-50/10'}`}>
                        <img
                          src={`/v1/artists/${a.slug}-400.webp`}
                          srcSet={artistSrcSet(a.slug)}
                          sizes={ARTIST_SIZES}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          width="400"
                          height="500"
                          className="size-full object-cover object-top"
                        />
                        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-noir-950 via-noir-950/70 to-transparent px-5 pt-16 pb-4 text-left">
                          <span className="block font-display text-[1.7rem] leading-none">{a.name}</span>
                          <span className="mt-1.5 block text-[11px] tracking-[0.22em] text-gold-300 uppercase">{a.role}</span>
                        </span>
                        {match === i && (
                          <span className="absolute top-3 left-3 rounded-full bg-gold-400 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-noir-950 uppercase">
                            Your match
                          </span>
                        )}
                        {on && (
                          <span className="absolute top-3 right-3 grid size-9 place-items-center rounded-full border border-cream-50/25 bg-noir-950/60 text-cream-50 backdrop-blur-sm">
                            <IconFlip className="size-4" />
                          </span>
                        )}
                        {!on && <span className="absolute inset-0 bg-noir-950/35" />}
                      </span>

                      {/* Back: signature work */}
                      <span className="absolute inset-0 flex flex-col overflow-hidden rounded-[24px] border border-gold-400/50 bg-noir-800 p-4 text-left [backface-visibility:hidden] [transform:rotateY(180deg)]">
                        <span className="text-[10px] tracking-[0.26em] text-gold-300 uppercase">Signature work</span>
                        <span className="relative mt-2 block min-h-0 flex-1 overflow-hidden rounded-2xl">
                          <img src={a.work.src} alt="" loading="lazy" decoding="async" width="480" height="600" className="size-full object-cover object-top" />
                          <span className="absolute bottom-2 left-2 rounded-full bg-noir-950/70 px-2.5 py-1 text-[11px] backdrop-blur-sm">{a.work.label}</span>
                        </span>
                        <span className="mt-3 flex flex-wrap gap-1.5">
                          {a.skills.map((s) => (
                            <span key={s} className="rounded-full border border-cream-50/15 px-2.5 py-1 text-[11px] text-cream-50">
                              {s}
                            </span>
                          ))}
                        </span>
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="mt-4 flex items-center justify-center gap-4 short:lg:mt-2">
              <button type="button" onClick={() => go(active - 1)} aria-label="Previous artist" className="grid size-10 place-items-center rounded-full border border-cream-50/15 text-cream-50 transition-colors hover:border-gold-400/60 hover:text-gold-300">
                <IconArrow className="size-4 rotate-180" />
              </button>
              <p className="text-center text-[11px] tracking-[0.22em] whitespace-nowrap text-cream-300 uppercase">
                <span className="text-gold-300">{String(active + 1).padStart(2, '0')}</span> / {String(N).padStart(2, '0')} · Tap card to flip
              </p>
              <button type="button" onClick={() => go(active + 1)} aria-label="Next artist" className="grid size-10 place-items-center rounded-full border border-cream-50/15 text-cream-50 transition-colors hover:border-gold-400/60 hover:text-gold-300">
                <IconArrow className="size-4" />
              </button>
            </div>
          </div>

          {/* Artist details */}
          <div aria-live="polite" className="lg:self-center">
            <p className="text-[11px] tracking-[0.3em] text-gold-300 uppercase">{artist.role}</p>
            <p className="mt-1 font-display text-5xl leading-none font-medium sm:text-6xl lg:text-[3.6rem]">{artist.name}</p>
            <p className="mt-2 text-sm text-cream-300">{artist.trained}</p>
            <dl className="mt-5 grid grid-cols-2 overflow-hidden rounded-2xl border border-cream-50/10">
              <div className="border-r border-cream-50/10 px-4 py-3">
                <dt className="text-[10px] tracking-[0.2em] text-cream-300 uppercase">Experience</dt>
                <dd className="mt-1 font-display text-2xl">{artist.years} yrs</dd>
              </div>
              <div className="px-4 py-3">
                <dt className="text-[10px] tracking-[0.2em] text-cream-300 uppercase">Happy clients</dt>
                <dd className="mt-1 font-display text-2xl">{artist.clients}</dd>
              </div>
            </dl>
            <blockquote className="mt-5 border-l border-gold-400/60 pl-4 font-display text-lg leading-snug text-cream-50 italic">
              “{artist.mantra}”
            </blockquote>
            <a
              href={whatsappLink(bookText)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-gold-600 via-gold-300 to-gold-400 px-6 text-sm font-semibold text-noir-950 shadow-[0_10px_40px_-12px_rgb(217_173_98/0.7)] transition-transform hover:-translate-y-0.5"
            >
              <IconWhatsApp className="size-[18px]" />
              Book with {artist.name}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ArtistsDeck
