// Version 3, section 7: "Who's coming?". Simple tabs: for her, for him,
// for two. Only that group's packages show, so each visitor sees just
// what is for them; duo packages list her part and his part separately. Each package lists what is inside, the price if booked
// separately, the package price and the saving, with "Add to bill" into
// the shared bill. The middle one is the most picked.
import { useEffect, useState } from 'react'
import { SECTION_IDS } from '../../common/constants/siteInfo'
import { PACKAGES, separately } from '../constants/packagesContent'
import { rupees } from '../constants/beforeAfterContent'
import { bill, useBill } from '../billStore'

const TABS = [
  { id: 'her', label: 'For her' },
  { id: 'him', label: 'For him' },
  { id: 'duo', label: 'For two' },
]

function WhosComing() {
  const [group, setGroup] = useState(() => (sessionStorage.getItem('v3-who') === 'him' ? 'him' : 'her'))
  const items = useBill()

  useEffect(() => {
    const on = (e) => setGroup(e.detail === 'him' ? 'him' : 'her')
    window.addEventListener('v3-who', on)
    return () => window.removeEventListener('v3-who', on)
  }, [])

  const list = PACKAGES[group]

  return (
    <section
      id={SECTION_IDS.packages}
      aria-labelledby="who-title"
      className="relative bg-white py-16 sm:py-20 lg:flex lg:flex-col lg:pt-[112px] lg:pb-20 lg:short:pt-[84px] lg:short:pb-4"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8 lg:min-h-0 lg:flex-1">
        {/* Head: title and tabs */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="who-title" className="font-display text-[2.8rem] leading-[0.9] font-medium text-olive-950 sm:text-6xl lg:text-[3.4rem] lg:short:text-[2.8rem]">
              Who's <em className="font-semibold text-clay-500">coming</em>?
            </h2>
            <p className="mt-3 text-[14px] text-olive-600">Pick who it's for. Every package shows exactly what's inside.</p>
          </div>
          <div className="flex gap-7 border-b border-sand-300" role="tablist" aria-label="Packages for">
            {TABS.map((t) => {
              const on = t.id === group
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setGroup(t.id)}
                  className={`-mb-px border-b-2 pb-2.5 text-[16px] font-semibold outline-none transition-colors focus-visible:text-clay-500 ${
                    on ? 'border-clay-500 text-olive-950' : 'border-transparent text-olive-600 hover:text-olive-950'
                  }`}
                >
                  {t.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Packages */}
        <div className="mt-8 lg:mt-8 lg:short:mt-5">
          <ul key={group} className="grid gap-4 md:grid-cols-3 lg:gap-5">
              {list.map((p, i) => {
                const sep = separately(p)
                const billId = `pkg-${group}-${p.id}`
                const inBill = items.some((x) => x.id === billId)
                return (
                  <li
                    key={p.id}
                    className={`v3-in relative flex flex-col rounded-2xl p-5 lg:min-h-0 lg:short:p-4 ${p.top ? 'bg-olive-950 text-white' : 'border border-sand-300 bg-white'}`}
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <p className={`font-display text-[1.7rem] leading-none ${p.top ? 'text-white' : 'text-olive-950'}`}>{p.name}</p>
                      {p.top && <span className="text-[13px] font-semibold text-clay-500">Most picked</span>}
                    </div>
                    <p className={`mt-1 text-[12px] ${p.top ? 'text-white/60' : 'text-olive-600'}`}>{p.note}</p>
                    <ul className={`mt-3 flex-1 space-y-1 text-[13px] ${p.top ? 'text-white/85' : 'text-olive-800'}`}>
                      {p.items.map(([n, v], k) => {
                        const [who, what] = n.includes(' · ') ? n.split(' · ') : [null, n]
                        const head = who && (k === 0 || !p.items[k - 1][0].startsWith(who))
                        return (
                        <li key={n} className={`flex items-baseline gap-2 ${head && k > 0 ? 'pt-1.5' : ''}`}>
                          {head ? (
                            <span className={`w-9 shrink-0 text-[12px] font-semibold ${p.top ? 'text-white/50' : 'text-olive-600'}`}>{who}</span>
                          ) : who ? (
                            <span className="w-9 shrink-0" />
                          ) : null}
                          <span className="text-clay-500">+</span>
                          <span className="flex-1">{what}</span>
                          <span className={`tabular-nums ${p.top ? 'text-white/45' : 'text-olive-600/70'}`}>{rupees(v)}</span>
                        </li>
                        )
                      })}
                    </ul>
                    <div className={`mt-3 flex items-end justify-between gap-3 border-t pt-3 ${p.top ? 'border-white/15' : 'border-sand-300'}`}>
                      <div>
                        <p className={`text-[12px] ${p.top ? 'text-white/50' : 'text-olive-600'}`}>
                          <span className="line-through">{rupees(sep)}</span> · save {rupees(sep - p.price)}
                        </p>
                        <p className="font-display text-[2rem] leading-none tabular-nums">{rupees(p.price)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => bill.toggle({ id: billId, name: `${p.name} package`, price: p.price })}
                        aria-pressed={inBill}
                        className={`inline-flex h-11 shrink-0 items-center rounded-lg px-4 text-[14px] font-semibold transition-colors ${
                          inBill ? 'border border-clay-500 text-clay-500' : 'bg-clay-500 text-white hover:bg-clay-600'
                        }`}
                      >
                        {inBill ? '✓ Added' : '+ Add to bill'}
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
        </div>
      </div>
    </section>
  )
}

export default WhosComing
