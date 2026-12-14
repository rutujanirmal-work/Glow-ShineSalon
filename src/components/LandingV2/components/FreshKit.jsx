// Version 2, section 8: "The Fresh Kit". Hygiene shown as a sealed kit on
// an oak table, in real top-down photos. When the section comes on screen
// the box opens with the tools inside, they come out one by one and land
// around it, then the lid shuts. When the section scrolls away the box opens,
// the tools go back in and it closes, ready to play again. Photos have a transparent background
// and sit on the white section. Brand names are text only.
import { useEffect, useRef, useState } from 'react'
import { SECTION_IDS } from '../../common/constants/siteInfo'

// x, y = centre on the table (%), w = width (%); m* = mobile layout.
const TOOLS = [
  { id: 'blade', ix: -6, iy: -4, name: 'Blade', line: 'New blade, every client', x: 17, y: 27, w: 15, mx: 22, my: 13, mw: 30 },
  { id: 'comb', ix: 0, iy: -4, name: 'Comb', line: 'Soaked 10 min in Barbicide', x: 50, y: 17, w: 19, mx: 77, my: 13, mw: 34 },
  { id: 'spray', ix: 6, iy: -4, name: 'Sanitiser', line: 'Hands and chair, before you sit', x: 83, y: 27, w: 11, mx: 22, my: 87, mw: 20 },
  { id: 'towel', ix: -6, iy: 4, name: 'Hot towel', line: 'Used once, washed at 90°C', x: 17, y: 72, w: 17, mx: 77, my: 87, mw: 32 },
  { id: 'strip', ix: 0, iy: 4, name: 'Neck strip', line: 'Fresh paper at your collar', x: 50, y: 82, w: 12, mx: 50, my: 87, mw: 22 },
  { id: 'cape', ix: 6, iy: 4, name: 'Cape', line: 'Clean cape, every time', x: 83, y: 72, w: 18, mx: 50, my: 13, mw: 26 },
]
const BRANDS = ['Wahl', 'Andis', "L'Oréal Professionnel", 'Beardo', 'Barbicide']
const src = (slug, w) => `/v2/kit/${slug}-${w}.webp`

function FreshKit() {
  const ref = useRef(null)
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  // closed -> open (tools inside) -> out (tools on the table) -> shut (lid
  // closed, tools stay out). Leaving: back (box open, tools inside) -> closed.
  const [phase, setPhase] = useState(reduced ? 'shut' : 'closed')
  const phaseRef = useRef(phase)
  useEffect(() => {
    phaseRef.current = phase
  }, [phase])

  useEffect(() => {
    if (reduced) return
    const el = ref.current
    if (!el) return
    let timers = []
    const later = (ms, p) => timers.push(setTimeout(() => setPhase(p), ms))
    const io = new IntersectionObserver(
      ([e]) => {
        timers.forEach(clearTimeout)
        timers = []
        if (e.isIntersecting) {
          if (phaseRef.current === 'closed') later(250, 'open')
          else setPhase('open')
          later(1150, 'out')
          later(1150 + 200 + (TOOLS.length - 1) * 170 + 1000, 'shut')
        } else if (phaseRef.current !== 'closed') {
          setPhase('back')
          later(400 + TOOLS.length * 110 + 900, 'closed')
        }
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      timers.forEach(clearTimeout)
    }
  }, [reduced])

  const lid = phase === 'open' || phase === 'out' || phase === 'back'
  const open = phase === 'out' || phase === 'shut'
  const n = TOOLS.length

  return (
    <section
      ref={ref}
      id={SECTION_IDS.standards}
      aria-labelledby="kit-title"
      className="relative bg-white py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[92px] lg:pb-8 lg:short:pt-[84px] lg:short:pb-5"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-12">
        {/* Words */}
        <div className="flex min-w-0 flex-col">
          <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.32em] text-ink-500 uppercase">
            <span className="h-px w-7 bg-ink-950" />
            08 · Standards
          </p>
          <h2
            id="kit-title"
            className="mt-3 font-display text-[2.7rem] leading-[0.95] font-medium text-ink-950 sm:text-6xl lg:text-[3.3rem] lg:short:mt-2 lg:short:text-[2.7rem]"
          >
            A fresh kit for <em className="font-semibold">every</em> client
            <span className="text-signal-500">.</span>
          </h2>
          <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-ink-700 lg:short:mt-3">
            Cleaned and sealed after the last client, opened at your chair. Nothing in it has touched anyone before you.
          </p>

          <ul className="mt-8 hidden border-t border-ink-100 lg:mt-7 lg:block lg:short:mt-5">
            {TOOLS.map((t, i) => (
              <li
                key={t.id}
                className={`flex items-baseline justify-between gap-4 border-b border-ink-100 py-2 transition-[opacity,translate] duration-500 lg:short:py-1.5 ${
                  open ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-30'
                }`}
                style={{ transitionDelay: open ? `${400 + i * 170}ms` : '0ms' }}
              >
                <span className="text-[11px] tracking-[0.2em] text-ink-950 uppercase">{t.name}</span>
                <span className="text-right text-[12px] text-ink-500">{t.line}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-[10px] tracking-[0.18em] text-ink-500 uppercase lg:short:mt-3">
            <span className="text-ink-950">On our shelf</span>
            {BRANDS.map((b) => (
              <span key={b}>{b}</span>
            ))}
          </p>
        </div>

        {/* Table */}
        <div
          className="relative aspect-[4/5] w-full overflow-hidden bg-white [container-type:size] sm:aspect-[4/3] lg:aspect-auto lg:h-full">
          {/* Box: closed and open pictures crossfade */}
          <div className="absolute top-1/2 left-1/2 w-[54%] -translate-x-1/2 -translate-y-1/2 sm:w-[38%] lg:w-[34%]">
            <img
              src={src('box-closed', 640)}
              srcSet={`${src('box-closed', 400)} 400w, ${src('box-closed', 640)} 640w`}
              sizes="(max-width: 1023px) 46vw, 300px"
              alt=""
              width="640"
              height="640"
              loading="lazy"
              decoding="async"
              className={`w-full transition-opacity duration-500 ${lid ? 'opacity-0' : 'opacity-100'}`}
            />
            <img
              src={src('box-open', 640)}
              srcSet={`${src('box-open', 400)} 400w, ${src('box-open', 640)} 640w`}
              sizes="(max-width: 1023px) 46vw, 300px"
              alt="The Glow & Shine kit box, opened at the chair"
              width="640"
              height="640"
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 w-full transition-opacity duration-500 ${lid ? 'opacity-100' : 'opacity-0'}`}
            />
            {/* Branding printed on the lid (left of the ribbon) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute top-1/2 left-[5%] flex w-[62%] -translate-y-1/2 flex-col items-center text-center transition-opacity duration-300 ${lid ? 'opacity-0' : 'opacity-100 delay-200'}`}
            >
              <span className="text-[1.6cqw] tracking-[0.32em] text-[#c9a96a] uppercase lg:text-[0.95cqw]">Men's grooming</span>
              <span className="mt-[0.4em] font-display text-[4.6cqw] leading-none whitespace-nowrap text-white lg:text-[2.6cqw]">
                Glow <em className="text-signal-500">&amp;</em> Shine
              </span>
              <span className="my-[0.9cqw] h-px w-1/3 bg-[#c9a96a]/70" />
              <span className="text-[1.55cqw] tracking-[0.26em] whitespace-nowrap text-white/75 uppercase lg:text-[0.9cqw]">Fresh kit · No. 038</span>
              <span className="mt-[0.5em] font-display text-[2cqw] text-white/60 italic lg:text-[1.2cqw]">Sealed for you</span>
            </div>
          </div>

          {/* Tools: start inside the box, fly out to their spot */}
          {TOOLS.map((t, i) => {
            const delay = phase === 'out' ? 200 + i * 170 : phase === 'back' ? 400 + (n - 1 - i) * 110 : 0
            return (
              <figure
                key={t.id}
                className="absolute top-[var(--my)] left-[var(--mx)] w-[var(--mw)] lg:top-[var(--y)] lg:left-[var(--x)] lg:w-[var(--w)]"
                style={{
                  '--x': `${t.x}%`,
                  '--y': `${t.y}%`,
                  '--w': `${t.w}%`,
                  '--mx': `${t.mx}%`,
                  '--my': `${t.my}%`,
                  '--mw': `${t.mw}%`,
                  '--dx': 50 - t.x + t.ix,
                  '--dy': 50 - t.y + t.iy,
                  '--mdx': 50 - t.mx + t.ix * 1.4,
                  '--mdy': 50 - t.my + t.iy * 0.8,
                }}
              >
                <div
                  className={`kit-tool transition-[translate,scale,opacity,rotate] duration-[900ms] ease-[cubic-bezier(.2,1.25,.35,1)] ${open ? 'is-out' : phase === 'open' || phase === 'back' ? 'is-in' : ''}`}
                  style={{ transitionDelay: `${delay}ms` }}
                >
                  <img
                    src={src(t.id, 400)}
                    alt={`${t.name}: ${t.line}`}
                    width="400"
                    height="400"
                    loading="lazy"
                    decoding="async"
                    className="w-full"
                  />
                  <figcaption
                    className={`mt-1 text-center text-[9px] tracking-[0.16em] whitespace-nowrap text-ink-700 uppercase transition-opacity duration-500 sm:text-[10px] ${open ? 'opacity-100' : 'opacity-0'}`}
                    style={{ transitionDelay: open ? `${delay + 600}ms` : '0ms' }}
                  >
                    {t.name}
                  </figcaption>
                </div>
              </figure>
            )
          })}

          <p
            className={`absolute bottom-3 left-1/2 -translate-x-1/2 text-[9px] tracking-[0.24em] whitespace-nowrap text-ink-500 uppercase transition-opacity duration-500 lg:hidden ${open ? 'opacity-0' : 'opacity-100'}`}
          >
            Sealed for you
          </p>
        </div>
      </div>
    </section>
  )
}

export default FreshKit
