// Version 3, section 2: "Lookbook Wall". A pinboard of real work. The
// visitor first says who it's for (her / him); the wall reshuffles to only
// that side's looks, and that side's categories appear. If they picked a
// look in the hero, the wall already opens on that side. Tiles show only
// the photo; name and price slide in on hover. Tapping a tile opens a
// sheet with the details and a WhatsApp booking. Looks can be saved with
// the heart and booked together from the tray.
import { useEffect, useState } from 'react'
import { SALON, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { CATS, LOOKS, rupees, wallSrc } from '../constants/lookbookContent'
import { IconArrow, IconWhatsApp } from './V3Icons'
import { bill, useBill } from '../billStore'

const FACES = { her: '/v3/hero/bob-400.webp', him: '/v3/hero/fade-400.webp' }
const MOBILE_CAP = 8

function Heart({ on }) {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true">
      <path
        d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z"
        fill={on ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  )
}

function LookbookWall() {
  const [who, setWho] = useState(() => sessionStorage.getItem('v3-who') || 'both')
  const [cat, setCat] = useState('All')
  const savedLooks = useBill()
  const saved = savedLooks.map((x) => x.id)
  const [openId, setOpenId] = useState(null)
  const [showAll, setShowAll] = useState(false)

  // A look picked in the hero sets the side here too.
  useEffect(() => {
    const on = (e) => {
      setWho(e.detail)
      setCat('All')
    }
    window.addEventListener('v3-who', on)
    return () => window.removeEventListener('v3-who', on)
  }, [])

  useEffect(() => {
    if (!openId) return
    const esc = (e) => e.key === 'Escape' && setOpenId(null)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [openId])

  const choose = (w) => {
    setWho(w)
    setCat('All')
    setShowAll(false)
  }
  const looks = LOOKS.filter((l) => (who === 'both' || l.who === who) && (cat === 'All' || l.cat === cat))
  // "Both": alternate hers and his so neither side crowds the top.
  const ordered =
    who === 'both'
      ? looks
          .filter((l) => l.who === 'her')
          .flatMap((l, i) => [l, looks.filter((x) => x.who === 'him')[i]].filter(Boolean))
      : looks
  const toggleSave = (id) => {
    const l = LOOKS.find((x) => x.id === id)
    bill.toggle({ id, name: l.name, price: l.price })
  }
  const bookAll = whatsappLink(
    `Hi ${SALON.name}, I'd like to book: ${savedLooks.map((l) => `${l.name} (${rupees(l.price)})`).join(', ')}. Total ${rupees(savedLooks.reduce((s, l) => s + l.price, 0))}.`,
  )
  const open = LOOKS.find((l) => l.id === openId)
  const label = who === 'both' ? 'looks for her and him' : `looks for ${who}`

  return (
    <section
      id={SECTION_IDS.services}
      aria-labelledby="wall-title"
      className="relative bg-white py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[96px] lg:pb-6 lg:short:pt-[88px] lg:short:pb-4"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1.38fr)_minmax(0,0.62fr)] lg:grid-rows-[minmax(0,1fr)] lg:gap-12">
        {/* Choices */}
        <div className="flex min-w-0 flex-col lg:order-2">
          <h2 id="wall-title" className="font-display text-[3rem] leading-[0.9] font-medium text-olive-950 sm:text-6xl lg:text-[3.6rem] lg:short:text-[3rem]">
            See the work<span className="text-clay-500">,</span> <em className="font-semibold text-clay-500">then</em> book.
          </h2>

          <p className="mt-6 text-[13px] font-medium text-olive-800 lg:short:mt-4">Who's it for?</p>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            {['her', 'him'].map((w) => {
              const on = who === w
              return (
                <button
                  key={w}
                  type="button"
                  onClick={() => choose(on ? 'both' : w)}
                  aria-pressed={on}
                  className={`group flex items-center gap-3 overflow-hidden rounded-xl border p-1.5 text-left transition-colors ${
                    on ? 'border-clay-500 bg-clay-500 text-white' : 'border-sand-300 text-olive-950 hover:border-olive-950'
                  }`}
                >
                  <span className="block aspect-[4/5] h-20 shrink-0 overflow-hidden rounded-lg lg:h-[clamp(4rem,11svh,6.5rem)]">
                    <img src={FACES[w]} alt="" width="400" height="400" loading="lazy" className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[1.5rem] leading-none">For {w}</span>
                    <span className={`mt-1 inline-flex items-center gap-1.5 text-[11px] ${on ? 'text-white/85' : 'text-olive-600'}`}>
                      {LOOKS.filter((l) => l.who === w).length} looks <IconArrow className="size-3" />
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* That side's categories */}
          {who !== 'both' && (
            <div key={who} className="v3-in mt-5 flex flex-wrap gap-x-4 gap-y-1.5 lg:short:mt-3" role="group" aria-label="Category">
              {['All', ...CATS[who]].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setCat(c)
                    setShowAll(false)
                  }}
                  aria-pressed={cat === c}
                  className={`border-b-2 pb-0.5 text-[14px] transition-colors ${
                    cat === c ? 'border-clay-500 text-olive-950' : 'border-transparent text-olive-600 hover:text-olive-950'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}


          {/* Your bill: saved looks, prices, total, one booking */}
          <div className="mt-6 hidden flex-col rounded-xl border border-sand-300 lg:mt-5 lg:flex lg:min-h-0 lg:flex-1">
            <p className="flex items-center justify-between border-b border-sand-300 px-3 py-2 text-[11px] font-semibold tracking-[0.16em] text-olive-950 uppercase">
              Your bill
              <span className="font-normal tracking-normal text-olive-600 normal-case">
                {savedLooks.length ? `${savedLooks.length} look${savedLooks.length > 1 ? 's' : ''}` : 'Save, then book'}
              </span>
            </p>
            {savedLooks.length ? (
              <>
                <ul className="min-h-0 flex-1 overflow-y-auto px-3 pt-1.5 [scrollbar-width:thin]">
                  {savedLooks.map((l) => (
                    <li key={l.id} className="v3-in flex items-baseline gap-2 py-1 text-[13px] text-olive-800">
                      <button type="button" onClick={() => bill.remove(l.id)} aria-label={`Remove ${l.name}`} className="text-olive-600 hover:text-clay-500">
                        ×
                      </button>
                      <span className="min-w-0 flex-1 truncate">{l.name}</span>
                      <span className="tabular-nums">{rupees(l.price)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-sand-300 px-3 py-2.5">
                  <p className="text-[12px] text-olive-600">
                    Total{' '}
                    <span key={saved.length} className="v3-in ml-1 inline-block font-display text-[1.4rem] text-olive-950">
                      {rupees(savedLooks.reduce((s, l) => s + l.price, 0))}
                    </span>
                  </p>
                  <a
                    href={bookAll}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-clay-500 px-4 text-[11px] font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-clay-600"
                  >
                    <IconWhatsApp className="size-4" />
                    Book all
                  </a>
                </div>
              </>
            ) : (
              <ol className="flex flex-1 flex-col justify-center gap-3 px-4 py-3 text-[13px] text-olive-800">
                <li className="flex items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sand-200 text-clay-500">
                    <Heart />
                  </span>
                  Save the looks you like
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sand-200 font-display text-[13px] text-clay-500">₹</span>
                  Your bill adds up here
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sand-200 text-clay-500">
                    <IconWhatsApp className="size-3.5" />
                  </span>
                  Book them all at once
                </li>
              </ol>
            )}
          </div>
        </div>

        {/* Wall */}
        <div aria-label={`${ordered.length} ${label}`} className="min-w-0 rounded-2xl bg-sand-200 p-2.5 sm:p-3 lg:order-1 lg:overflow-y-auto lg:[scrollbar-width:none]">
          <ul key={`${who}-${cat}`} className="columns-2 gap-2.5 sm:columns-3 sm:gap-3 xl:columns-4">
            {ordered.map((l, i) => {
              const isSaved = saved.includes(l.id)
              return (
                <li
                  key={l.id}
                  className={`group v3-in relative mb-2.5 break-inside-avoid sm:mb-3 ${!showAll && i >= MOBILE_CAP ? 'hidden lg:block' : ''}`}
                  style={{ animationDelay: `${Math.min(i, 10) * 45}ms` }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(l.id)}
                    aria-label={`${l.name}, ${rupees(l.price)}`}
                    className="group relative block w-full overflow-hidden rounded-md bg-white p-1.5 shadow-[0_6px_16px_-10px_rgb(34_37_27/0.45)]"
                  >
                    <img
                      src={wallSrc(l.id)}
                      alt={l.alt}
                      width="420"
                      height={l.shape === 'tall' ? 560 : 420}
                      loading="lazy"
                      decoding="async"
                      className="w-full rounded-sm transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex translate-y-2 items-center gap-2 rounded-md bg-white/95 py-1.5 pr-1.5 pl-2.5 opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[1rem] leading-[1.05] text-olive-950 italic">{l.name}</span>
                      <span className="text-[12px] font-semibold text-clay-500">{rupees(l.price)}</span>
                    </span>
                    <span className="shrink-0 text-[10px] leading-tight text-olive-600">
                      Tap <span className="text-clay-500">♥</span>
                      <br />
                      to add
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 z-10">
                    <button
                      type="button"
                      onClick={() => toggleSave(l.id)}
                      aria-pressed={isSaved}
                      aria-label={isSaved ? `Remove ${l.name} from saved` : `Save ${l.name}`}
                      className={`grid size-8 place-items-center rounded-full transition-colors ${
                        isSaved ? 'bg-clay-500 text-white' : 'bg-white/90 text-olive-950 hover:text-clay-500'
                      }`}
                    >
                      <Heart on={isSaved} />
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
          {!showAll && ordered.length > MOBILE_CAP && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="mt-1 w-full rounded-lg border border-olive-950 py-3 text-[12px] font-semibold tracking-[0.14em] text-olive-950 uppercase lg:hidden"
            >
              Show all {ordered.length} looks
            </button>
          )}
        </div>
      </div>

      {/* Saved bar on phones */}
      {savedLooks.length > 0 && (
        <a
          href={bookAll}
          target="_blank"
          rel="noreferrer"
          className="sticky bottom-3 z-30 mx-5 mt-4 flex items-center justify-between rounded-xl bg-olive-950 px-4 py-3 text-white lg:hidden"
        >
          <span className="text-[13px]">
            {savedLooks.length} saved · {rupees(savedLooks.reduce((s, l) => s + l.price, 0))}
          </span>
          <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] uppercase">
            Book together <IconArrow className="size-3.5" />
          </span>
        </a>
      )}

      {/* Look sheet */}
      {open && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-olive-950/55 p-0 backdrop-blur-sm sm:items-center sm:p-6" onClick={() => setOpenId(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={open.name}
            onClick={(e) => e.stopPropagation()}
            className="v3-in grid w-full max-w-3xl overflow-hidden rounded-t-2xl bg-white sm:grid-cols-2 sm:rounded-2xl"
          >
            <img src={wallSrc(open.id)} alt={open.alt} width="420" height="560" className="h-64 w-full object-cover sm:h-full sm:max-h-[520px]" />
            <div className="flex flex-col p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <p className="text-[11px] tracking-[0.24em] text-clay-500 uppercase">
                  For {open.who} · {open.cat}
                </p>
                <button type="button" onClick={() => setOpenId(null)} aria-label="Close" className="-mt-1 text-2xl leading-none text-olive-600 hover:text-olive-950">
                  ×
                </button>
              </div>
              <p className="mt-3 font-display text-[2.4rem] leading-none font-medium text-olive-950">{open.name}</p>
              <p className="mt-3 text-[15px] text-olive-800">{open.what}</p>
              <div className="mt-6 flex items-baseline gap-4 border-y border-sand-300 py-4">
                <span className="font-display text-[2rem] leading-none text-olive-950">{rupees(open.price)}</span>
                <span className="text-[12px] tracking-[0.14em] text-olive-600 uppercase">{open.time}</span>
              </div>
              <p className="mt-4 text-[13px] text-olive-600">Show this photo to your stylist; we'll match it to your hair and face.</p>
              <div className="mt-6 sm:mt-auto">
                <button
                  type="button"
                  onClick={() => toggleSave(open.id)}
                  aria-pressed={saved.includes(open.id)}
                  className={`inline-flex h-12 items-center gap-2.5 rounded-lg px-6 text-[11px] font-bold tracking-[0.18em] uppercase transition-colors ${
                    saved.includes(open.id) ? 'border border-clay-500 text-clay-500' : 'bg-clay-500 text-white hover:bg-clay-600'
                  }`}
                >
                  <Heart on={saved.includes(open.id)} />
                  {saved.includes(open.id) ? 'Added to your bill' : 'Save to your bill'}
                </button>
                <p className="mt-3 text-[12px] text-olive-600">Saved looks add up in your bill. Book them all together in one message.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default LookbookWall
