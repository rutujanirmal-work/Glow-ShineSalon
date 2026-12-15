// Version 3, section 3: "Before / After". One portrait in the middle, split
// by a thin line: left half before, right half after (same person, same
// frame). Hovering the left half slides the line across to show the whole
// before; the right half shows the whole after. Before notes sit on the
// left, what was done (steps, time, stylist, price) on the right, and the
// side being looked at comes forward. Round split thumbnails underneath
// move on every 3 seconds (a ring fills to show when), and stop while the
// visitor is looking. Clicking the portrait opens the full story with an
// "Add to your bill" that joins the shared bill in the Lookbook Wall.
// Phones: tap a half to see it whole; "Full story" opens the sheet.
import { useEffect, useRef, useState } from 'react'
import { SECTION_IDS } from '../../common/constants/siteInfo'
import { BA_SIZES, TRANSFORMS, baSrc, baSrcSet, rupees } from '../constants/beforeAfterContent'
import { bill, useBill } from '../billStore'
import { IconArrow } from './V3Icons'

const STEP_MS = 3000
const SPLIT = { both: 50, before: 100, after: 0 }

function BeforeAfterSplit() {
  const ref = useRef(null)
  const [who, setWho] = useState(() => sessionStorage.getItem('v3-who') || 'her')
  const [idx, setIdx] = useState(0)
  const [side, setSide] = useState('both')
  const [hold, setHold] = useState(false)
  const [inView, setInView] = useState(false)
  const [sheet, setSheet] = useState(false)
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [canHover] = useState(() => window.matchMedia('(hover: hover)').matches)
  const items = useBill()

  const list = TRANSFORMS.filter((t) => t.who === who)
  const t = list[idx] ?? list[0]
  const billId = `ba-${t.id}`
  const inBill = items.some((x) => x.id === billId)
  const playing = inView && !hold && !sheet && !reduced && side === 'both'

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Follow the side chosen in the hero or the wall.
  useEffect(() => {
    const on = (e) => {
      setWho(e.detail)
      setIdx(0)
    }
    window.addEventListener('v3-who', on)
    return () => window.removeEventListener('v3-who', on)
  }, [])

  useEffect(() => {
    if (!sheet) return
    const esc = (e) => e.key === 'Escape' && setSheet(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [sheet])

  const go = (i) => {
    setIdx(i)
    setSide('both')
  }
  const next = () => go((idx + 1) % list.length)
  const choose = (w) => {
    setWho(w)
    setIdx(0)
    setSide('both')
    sessionStorage.setItem('v3-who', w)
  }
  const addToBill = () => bill.toggle({ id: billId, name: t.name, price: t.price })

  // Desktop: which half the pointer is over. Phones: tap a half.
  const onMove = (e) => {
    if (!canHover) return
    const r = e.currentTarget.getBoundingClientRect()
    setSide(e.clientX - r.left < r.width / 2 ? 'before' : 'after')
  }
  const onTap = (e) => {
    if (canHover) return setSheet(true)
    const r = e.currentTarget.getBoundingClientRect()
    const s = e.clientX - r.left < r.width / 2 ? 'before' : 'after'
    setSide((cur) => (cur === s ? 'both' : s))
  }
  const split = SPLIT[side]

  return (
    <section
      ref={ref}
      id={SECTION_IDS.transformations}
      aria-labelledby="ba-title"
      className="relative bg-white py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[92px] lg:pb-6 lg:short:pt-[84px] lg:short:pb-4"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8 lg:min-h-0 lg:flex-1">
        {/* Head */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="ba-title" className="font-display text-[2.8rem] leading-[0.9] font-medium text-olive-950 sm:text-6xl lg:text-[3.4rem] lg:short:text-[2.8rem]">
            Same person<span className="text-clay-500">.</span> <em className="font-semibold text-clay-500">Better</em> day<span className="text-clay-500">.</span>
          </h2>
          <div role="group" aria-label="Show transformations for" className="flex gap-2">
            {['her', 'him'].map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => choose(w)}
                aria-pressed={who === w}
                className={`rounded-lg border px-5 py-2.5 text-[12px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                  who === w ? 'border-clay-500 bg-clay-500 text-white' : 'border-sand-300 text-olive-950 hover:border-olive-950'
                }`}
              >
                For {w}
              </button>
            ))}
          </div>
        </div>

        {/* Before info | portrait | after info */}
        <div className="mt-8 grid gap-6 lg:mt-5 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)] lg:items-center lg:gap-12 lg:short:mt-3">
          {/* Before */}
          <div
            className={`order-2 transition-opacity duration-500 lg:order-1 lg:text-right ${side === 'after' ? 'lg:opacity-30' : 'opacity-100'}`}
            aria-live="polite"
          >
            <p className="text-[11px] font-semibold tracking-[0.28em] text-olive-600 uppercase">Before</p>
            <p key={t.id} className="v3-in mt-3 font-display text-[1.6rem] leading-snug text-olive-800 italic lg:ml-auto lg:max-w-[16rem] lg:text-[1.9rem] lg:short:text-[1.6rem]">
              “{t.before}”
            </p>
          </div>

          {/* Portrait */}
          <div className="order-1 mx-auto w-full max-w-[340px] lg:order-2 lg:w-[min(30vw,calc((100svh-250px)*0.8),460px)] lg:max-w-none">
            <div
              className="group relative mx-auto aspect-[4/5] w-full cursor-pointer touch-manipulation overflow-hidden rounded-2xl bg-sand-200 select-none"
              onMouseMove={onMove}
              onMouseEnter={() => setHold(true)}
              onMouseLeave={() => {
                setHold(false)
                setSide('both')
              }}
              onClick={onTap}
              role="img"
              aria-label={`${t.name}: before and after, same person`}
            >
              {list.map((x, i) => (
                <div key={x.id} className={`absolute inset-0 transition-opacity duration-500 ${i === idx ? 'opacity-100' : 'opacity-0'}`}>
                  <img
                    src={baSrc(x.id, 'before')}
                    srcSet={baSrcSet(x.id, 'before')}
                    sizes={BA_SIZES}
                    alt=""
                    width="640"
                    height="800"
                    loading="lazy"
                    draggable="false"
                    className="absolute inset-0 size-full object-cover"
                  />
                  <img
                    src={baSrc(x.id, 'after')}
                    srcSet={baSrcSet(x.id, 'after')}
                    sizes={BA_SIZES}
                    alt=""
                    width="640"
                    height="800"
                    loading="lazy"
                    draggable="false"
                    className="absolute inset-0 size-full object-cover transition-[clip-path] duration-700 ease-[cubic-bezier(.65,0,.35,1)]"
                    style={{ clipPath: `inset(0 0 0 ${i === idx ? split : 50}%)` }}
                  />
                </div>
              ))}
              {/* The line */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_12px_rgb(0_0_0/0.25)] transition-[left] duration-700 ease-[cubic-bezier(.65,0,.35,1)]"
                style={{ left: `${split}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] font-semibold tracking-[0.24em] uppercase">
              <span className={side === 'after' ? 'text-olive-600/50' : 'text-olive-950'}>← Before</span>
              <button type="button" onClick={() => setSheet(true)} className="text-[11px] tracking-[0.14em] text-clay-500 lg:hidden">
                Full story
              </button>
              <span className={side === 'before' ? 'text-olive-600/50' : 'text-clay-500'}>After →</span>
            </div>
          </div>

          {/* After */}
          <div className={`order-3 transition-opacity duration-500 ${side === 'before' ? 'lg:opacity-30' : 'opacity-100'}`}>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-clay-500 uppercase">After</p>
            <div key={t.id} className="v3-in">
              <p className="mt-3 font-display text-[2.4rem] leading-none font-medium text-olive-950 lg:text-[2.8rem] lg:short:text-[2.3rem]">{t.name}</p>
              <p className="mt-3 text-[13px] text-olive-800">{t.steps.join('  →  ')}</p>
              <p className="mt-1 text-[12px] text-olive-600">
                {t.time} · by {t.stylist} · {t.done.toLocaleString('en-IN')} done here
              </p>
              <div className="mt-5 flex items-center gap-4 lg:short:mt-3">
                <span className="font-display text-[2.2rem] leading-none text-olive-950">{rupees(t.price)}</span>
                <button
                  type="button"
                  onClick={addToBill}
                  aria-pressed={inBill}
                  className={`inline-flex h-11 items-center gap-2 rounded-lg px-5 text-[11px] font-bold tracking-[0.16em] uppercase transition-colors ${
                    inBill ? 'border border-clay-500 text-clay-500' : 'bg-clay-500 text-white hover:bg-clay-600'
                  }`}
                >
                  {inBill ? '✓ In your bill' : '+ Add to bill'}
                </button>
              </div>
              {items.length > 0 && (
                <a href={`#${SECTION_IDS.services}`} className="mt-3 inline-flex items-center gap-1.5 text-[12px] text-olive-600 hover:text-clay-500">
                  Your bill: {items.length} · {rupees(items.reduce((s, x) => s + x.price, 0))} <IconArrow className="size-3 -rotate-90" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Circles */}
        <div className="mt-8 flex justify-center gap-3 sm:gap-4 lg:mt-4 lg:short:mt-3" role="group" aria-label="Transformations">
          {list.map((x, i) => {
            const on = i === idx
            return (
              <button
                key={x.id}
                type="button"
                onClick={() => go(i)}
                onMouseEnter={() => setHold(true)}
                onMouseLeave={() => setHold(false)}
                aria-label={x.name}
                aria-current={on}
                className="relative size-14 shrink-0 rounded-full sm:size-16 lg:short:size-12"
              >
                <span className={`absolute inset-[4px] overflow-hidden rounded-full transition-opacity ${on ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}>
                  <img src={`/v3/ba/${x.id}-before-400.webp`} alt="" width="400" height="500" loading="lazy" className="absolute inset-0 size-full object-cover object-top" />
                  <img
                    src={`/v3/ba/${x.id}-after-400.webp`}
                    alt=""
                    width="400"
                    height="500"
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover object-top [clip-path:inset(0_0_0_50%)]"
                  />
                  <span className="absolute inset-y-0 left-1/2 w-px bg-white" />
                </span>
                <svg viewBox="0 0 64 64" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
                  <circle cx="32" cy="32" r="30" fill="none" stroke="var(--color-sand-300)" strokeWidth="2" />
                  {on && (
                    <circle
                      key={`${who}-${x.id}`}
                      cx="32"
                      cy="32"
                      r="30"
                      fill="none"
                      stroke="var(--color-clay-500)"
                      strokeWidth="2.5"
                      strokeDasharray="188.5"
                      className="ba-ring"
                      style={{ animationPlayState: playing ? 'running' : 'paused', animationDuration: `${STEP_MS}ms` }}
                      onAnimationEnd={next}
                    />
                  )}
                </svg>
              </button>
            )
          })}
        </div>
        <p className="mt-2 hidden text-center text-[11px] tracking-[0.12em] text-olive-600 lg:block">Hover a side to see it whole · click the photo for the full story</p>
      </div>

      {/* Full story */}
      {sheet && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-olive-950/55 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setSheet(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.name}
            onClick={(e) => e.stopPropagation()}
            className="v3-in w-full max-w-3xl overflow-hidden rounded-t-2xl bg-white sm:rounded-2xl"
          >
            <div className="flex justify-center gap-3 px-4 pt-4 sm:px-7 sm:pt-7">
              {['before', 'after'].map((s) => (
                <figure key={s} className="min-w-0">
                  <img src={baSrc(t.id, s)} alt={`${t.name}, ${s}`} width="640" height="800" className="aspect-[4/5] h-auto w-full max-w-[calc(min(360px,48svh)*0.8)] rounded-xl object-cover" />
                  <figcaption className={`pt-2 text-[11px] font-semibold tracking-[0.24em] uppercase ${s === 'after' ? 'text-clay-500' : 'text-olive-600'}`}>
                    {s}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
              <div>
                <p className="font-display text-[2.2rem] leading-none font-medium text-olive-950">{t.name}</p>
                <ol className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-olive-800">
                  {t.steps.map((s, i) => (
                    <li key={s}>
                      <span className="text-clay-500">{i + 1}.</span> {s}
                    </li>
                  ))}
                </ol>
                <p className="mt-2 text-[12px] text-olive-600">
                  {t.time} · by {t.stylist} · {t.done.toLocaleString('en-IN')} done here
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-display text-[2rem] leading-none text-olive-950">{rupees(t.price)}</span>
                <button
                  type="button"
                  onClick={addToBill}
                  aria-pressed={inBill}
                  className={`inline-flex h-12 items-center gap-2 rounded-lg px-6 text-[11px] font-bold tracking-[0.16em] uppercase transition-colors ${
                    inBill ? 'border border-clay-500 text-clay-500' : 'bg-clay-500 text-white hover:bg-clay-600'
                  }`}
                >
                  {inBill ? '✓ In your bill' : '+ Add to bill'}
                </button>
                <button type="button" onClick={() => setSheet(false)} aria-label="Close" className="text-2xl leading-none text-olive-600 hover:text-olive-950">
                  ×
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default BeforeAfterSplit
