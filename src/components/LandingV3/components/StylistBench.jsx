// Version 3, section 4: "One Bench". All eight stylists sit edge to edge in
// one strip; the shared chair and wall make it read as a single team photo.
// "What are you here for?" chips light up the stylists who do that work and
// fade the rest. Hovering (or tapping) a stylist lifts them and fills the
// card below: level, years, rating, next free slot, their own before/after
// from section 3, and that service with "Add to bill" (the shared bill).
// The visitor's side (from the hero, wall or Before/After) sits first.
// Phones: the bench scrolls sideways; tap to choose.
import { useEffect, useState } from 'react'
import { SECTION_IDS } from '../../common/constants/siteInfo'
import { SKILLS, STYLISTS, teamSrc, teamSrcSet } from '../constants/stylistsContent'
import { TRANSFORMS, rupees } from '../constants/beforeAfterContent'
import { bill, useBill } from '../billStore'

const SIZES = '(max-width: 1023px) 42vw, 150px'

function StylistBench() {
  const [who, setWho] = useState(() => sessionStorage.getItem('v3-who') || 'her')
  const [skill, setSkill] = useState(null)
  const [picked, setPicked] = useState(null)
  const items = useBill()

  useEffect(() => {
    const on = (e) => setWho(e.detail)
    window.addEventListener('v3-who', on)
    return () => window.removeEventListener('v3-who', on)
  }, [])

  const team = [...STYLISTS].sort((a, b) => (a.who === who ? 0 : 1) - (b.who === who ? 0 : 1))
  const shown = skill ? team.filter((x) => x.skills.includes(skill)) : team
  const s = shown.find((x) => x.id === picked) ?? shown[0]
  const work = TRANSFORMS.find((t) => t.id === s.work)
  const billId = `ba-${work.id}`
  const inBill = items.some((x) => x.id === billId)

  const chooseSkill = (k) => setSkill(k)

  return (
    <section
      id={SECTION_IDS.artists}
      aria-labelledby="bench-title"
      className="relative bg-white py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[92px] lg:pb-6 lg:short:pt-[84px] lg:short:pb-4"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8 lg:min-h-0 lg:flex-1">
        {/* Head */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="bench-title" className="font-display text-[2.8rem] leading-[0.9] font-medium text-olive-950 sm:text-6xl lg:text-[3.4rem] lg:short:text-[2.8rem]">
            Pick your <em className="font-semibold text-clay-500">chair</em>.
          </h2>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-olive-600 uppercase">What are you here for?</p>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Filter stylists by service">
              {[null, ...SKILLS].map((k) => (
                <button
                  key={k ?? 'all'}
                  type="button"
                  onClick={() => chooseSkill(k)}
                  aria-pressed={skill === k}
                  className={`rounded-lg border px-3.5 py-2 text-[12px] font-medium transition-colors ${
                    skill === k ? 'border-clay-500 bg-clay-500 text-white' : 'border-sand-300 text-olive-950 hover:border-olive-950'
                  }`}
                >
                  {k ?? 'All'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* The bench: one continuous team photo */}
        <div className="-mx-5 mt-7 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:mt-6 lg:overflow-visible lg:short:mt-4">
          <ul key={skill ?? 'all'} className="mx-auto flex w-max pt-3 lg:w-full lg:justify-center" aria-label="Our stylists">
            {shown.map((x, i) => {
              const on = x.id === s.id
              return (
                <li key={x.id} className="v3-in w-[42vw] max-w-[180px] shrink-0 lg:w-[12.5%] lg:max-w-none">
                  <button
                    type="button"
                    onMouseEnter={() => setPicked(x.id)}
                    onFocus={() => setPicked(x.id)}
                    onClick={() => setPicked(x.id)}
                    aria-pressed={on}
                    aria-label={`${x.name}, ${x.level}`}
                    className="block w-full text-left"
                  >
                    <span
                      className={`block overflow-hidden transition-[transform,filter,opacity] duration-500 ${i === 0 ? 'rounded-l-2xl' : ''} ${
                        i === shown.length - 1 ? 'rounded-r-2xl' : ''
                      } ${on ? '-translate-y-3 rounded-2xl shadow-[0_18px_30px_-14px_rgb(34_37_27/0.5)]' : ''}`}
                    >
                      <img
                        src={teamSrc(x.id)}
                        srcSet={teamSrcSet(x.id)}
                        sizes={SIZES}
                        alt={`${x.name}, ${x.level}, seated in the salon`}
                        width="560"
                        height="840"
                        loading="lazy"
                        className="aspect-[2/3] w-full object-cover object-top"
                      />
                    </span>
                    <span className={`mt-2 block text-center transition-colors ${on ? 'text-olive-950' : 'text-olive-600'}`}>
                      <span className="font-display text-[1.25rem] leading-none">{x.name}</span>
                      <span className={`mx-auto mt-1 block h-0.5 w-6 rounded-full transition-colors ${on ? 'bg-clay-500' : 'bg-transparent'}`} />
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        {/* The card */}
        <div
          key={s.id}
          className="v3-in mt-6 grid gap-5 rounded-2xl bg-sand-200 p-5 sm:grid-cols-[minmax(0,1.1fr)_auto] lg:mt-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,0.9fr)] lg:items-center lg:gap-8 lg:p-5 lg:short:mt-3 lg:short:p-4"
          aria-live="polite"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-clay-500 uppercase">
              {s.level} · {s.years} yrs
            </p>
            <p className="mt-1.5 font-display text-[1.7rem] leading-tight text-olive-950 italic lg:short:text-[1.45rem]">“{s.line}”</p>
            <p className="mt-2 text-[12px] text-olive-600">
              <span className="text-olive-950">★ {s.rating.toFixed(1)}</span> · {s.reviews} reviews · Good at {s.skills.join(', ').toLowerCase()}
            </p>
          </div>

          {/* Their own work */}
          <figure className="flex items-center gap-1.5">
            {['before', 'after'].map((side) => (
              <span key={side} className="text-center">
                <img src={`/v3/ba/${work.id}-${side}-400.webp`} alt={`${work.name} by ${s.name}, ${side}`} width="400" height="500" loading="lazy" className="h-[92px] w-[74px] rounded-lg object-cover object-top lg:short:h-[76px] lg:short:w-[61px]" />
                <span className={`mt-1 block text-[9px] font-semibold tracking-[0.2em] uppercase ${side === 'after' ? 'text-clay-500' : 'text-olive-600'}`}>{side}</span>
              </span>
            ))}
          </figure>

          <div className="sm:col-span-2 lg:col-span-1">
            <p className="text-[12px] text-olive-800">
              <span className="mr-1.5 inline-block size-2 rounded-full bg-emerald-600 align-middle" />
              Next free: <span className="font-semibold text-olive-950">{s.free}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <div>
                <p className="text-[12px] text-olive-600">{s.name}'s signature</p>
                <p className="font-display text-[1.35rem] leading-tight text-olive-950">
                  {work.name} · {rupees(work.price)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => bill.toggle({ id: billId, name: work.name, price: work.price })}
                aria-pressed={inBill}
                className={`inline-flex h-11 items-center rounded-lg px-5 text-[11px] font-bold tracking-[0.16em] uppercase transition-colors ${
                  inBill ? 'border border-clay-500 text-clay-500' : 'bg-clay-500 text-white hover:bg-clay-600'
                }`}
              >
                {inBill ? '✓ In your bill' : '+ Add to bill'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StylistBench
