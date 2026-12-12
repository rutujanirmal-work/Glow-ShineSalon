// Version 1, section 9: "Sent from the chair". A phone with the salon's chat
// open; while the section is on screen guest messages arrive one by one
// (typing dots, then the bubble, then a heart from the salon) and loop. The
// line of the newest message is shown big beside the phone. Filter chips
// replay the chat for one service. All messages are demo placeholders (see
// reviewsContent.js). Fits one screen on desktop.
import { useEffect, useRef, useState } from 'react'
import { SALON, SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { MESSAGES, REVIEW_FILTERS, REVIEW_STATS } from '../constants/reviewsContent'
import { IconWhatsApp } from './V1Icons'

const TYPING_MS = 1100
const READ_MS = 3400
const BARS = [6, 12, 18, 10, 22, 14, 8, 16, 24, 12, 18, 9, 20, 13, 7, 15, 21, 11, 17, 8, 14, 19, 10, 6]

function VoiceNote({ voice }) {
  const [playing, setPlaying] = useState(0)
  useEffect(() => {
    if (!playing) return undefined
    const t = setTimeout(() => setPlaying(0), 4000)
    return () => clearTimeout(t)
  }, [playing])

  const bars = (cls) => (
    <span className="flex h-6 items-center gap-[2px]">
      {BARS.map((h, i) => (
        <span key={i} className={`w-[3px] shrink-0 rounded-full ${cls}`} style={{ height: h }} />
      ))}
    </span>
  )

  return (
    <span className="block">
      <span className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setPlaying((p) => p + 1)}
          aria-label={`Play voice note, ${voice.length}`}
          className="grid size-8 shrink-0 place-items-center rounded-full bg-gold-400 text-noir-950"
        >
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="ml-0.5 size-3.5">
            <path d="M4 2.5v11l9-5.5z" />
          </svg>
        </button>
        <span className="relative">
          {bars('bg-cream-50/30')}
          <span key={playing} className={`absolute inset-y-0 left-0 overflow-hidden ${playing ? 'voice-progress' : 'w-0'}`}>
            {bars('bg-gold-300')}
          </span>
        </span>
        <span className="text-[11px] text-cream-50/60">{voice.length}</span>
      </span>
      <span className="mt-1.5 block text-[12.5px] leading-snug text-cream-50/75 italic">“{voice.said}”</span>
    </span>
  )
}

// Line icons for the chat screen (header and message bar).
const ICONS = {
  back: 'M15 5l-7 7 7 7',
  video: 'M3.5 7.5h11v9h-11zM14.5 10.5l6-3.5v10l-6-3.5',
  call: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z',
  dots: 'M12 5.5v.01M12 12v.01M12 18.5v.01',
  emoji: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.5 14.5s1.3 2 3.5 2 3.5-2 3.5-2M9 9.5v.01M15 9.5v.01',
  clip: 'M20 11.5l-8.2 8.2a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8',
  camera: 'M4 8h3l2-2.5h6L17 8h3v11H4zM12 16.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  mic: 'M12 3.5a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0v-5a3 3 0 0 1 3-3zM6.5 11a5.5 5.5 0 0 0 11 0M12 16.5V20',
}

function Icon({ name, className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={ICONS[name]} />
    </svg>
  )
}

function Avatar({ m, className }) {
  return m.photo ? (
    <img src={m.photo} alt="" width="320" height="400" loading="lazy" decoding="async" className={`rounded-full object-cover object-[center_20%] ${className}`} />
  ) : (
    <span className={`grid place-items-center rounded-full bg-gradient-to-br from-blush-200 to-blush-400 font-display font-semibold text-noir-950 ${className}`}>{m.name[0]}</span>
  )
}

function Bubble({ m }) {
  return (
    <li className="bubble-in rise relative ml-1.5 mr-8 w-fit max-w-[88%] rounded-xl rounded-tl-none bg-[#202c33] px-2.5 pt-2 pb-1.5 text-[13.5px] leading-snug text-cream-50 shadow-[0_1px_1px_rgb(0_0_0/0.3)]">
      <span className="mb-1 block text-[11.5px] font-medium text-gold-300">
        {m.name} <span className="font-normal text-cream-50/50">· {m.service}</span>
      </span>
      {m.photo && (
        <img src={m.photo} alt="" width="320" height="400" loading="lazy" decoding="async" className="mb-1.5 h-[88px] w-[150px] rounded-lg object-cover object-[center_20%]" />
      )}
      {m.voice ? <VoiceNote voice={m.voice} /> : <span className="block">{m.text}</span>}
      <span className="mt-0.5 block text-right text-[10px] text-cream-50/45">{m.time}</span>
      <span aria-label="The salon loved this" className="react-pop absolute -bottom-2.5 left-3 rounded-full bg-[#202c33] px-1.5 py-px text-[11px] ring-2 ring-[#0b141a]">
        ❤️
      </span>
    </li>
  )
}

function GuestMessages() {
  const [filter, setFilter] = useState('all')
  const [shown, setShown] = useState(0)
  const [typing, setTyping] = useState(true)
  const [inView, setInView] = useState(false)
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const sectionRef = useRef(null)
  const list = filter === 'all' ? MESSAGES : MESSAGES.filter((m) => m.cat === filter)
  // With reduced motion the chat is simply shown filled, with no animation.
  const count = still ? list.length : shown
  const isTyping = typing && inView && !still
  const current = list[Math.max(0, count - 1)]

  // Only animate while the section is on screen.
  useEffect(() => {
    const el = sectionRef.current
    if (!el || still) return undefined
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [still])

  // typing… → message → time to read → typing… ; after the last, start over.
  useEffect(() => {
    if (!inView) return undefined
    const t = setTimeout(
      () => {
        if (typing) {
          setShown((n) => n + 1)
          setTyping(false)
        } else if (shown >= list.length) {
          setShown(0)
          setTyping(true)
        } else {
          setTyping(true)
        }
      },
      typing ? TYPING_MS : READ_MS,
    )
    return () => clearTimeout(t)
  }, [inView, typing, shown, list.length])

  const jumpTo = (i) => {
    setShown(i + 1)
    setTyping(false)
  }

  const pickFilter = (key) => {
    setFilter(key)
    setShown(0)
    setTyping(true)
  }

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.reviews}
      aria-labelledby="reviews-title"
      className="relative overflow-clip bg-noir-900 py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[84px] lg:pb-6"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_40%_55%_at_35%_55%,rgb(217_173_98/0.13),transparent_70%)]" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)] gap-10 px-5 sm:px-8 lg:min-h-0 lg:flex-1 lg:grid-cols-[auto_minmax(0,600px)] lg:items-center lg:justify-center lg:gap-16 lg:px-10 xl:gap-20">
        {/* The phone */}
        <div className="order-2 flex justify-center lg:order-1 lg:h-full lg:min-h-0">
          <div className="relative flex h-[560px] w-[290px] flex-col overflow-hidden rounded-[42px] border-[7px] border-noir-950 bg-[#0b141a] shadow-[0_0_0_1.5px_rgb(217_173_98/0.55),0_40px_80px_-30px_rgb(0_0_0/0.9)] lg:aspect-[9/18] lg:h-full lg:max-h-[640px] lg:w-auto">
            <span aria-hidden="true" className="absolute top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-noir-950" />
            {/* Chat header, like a one-to-one chat */}
            <div className="flex items-center gap-2 bg-[#1f2c34] pt-9 pr-3 pb-2 pl-1.5 text-cream-50/85">
              <Icon name="back" className="size-5 shrink-0" />
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-600 font-display text-[14px] font-semibold text-noir-950">G&amp;S</span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-[14px] font-medium text-cream-50">{SALON.name}</span>
                <span className={`block text-[11.5px] ${isTyping ? 'text-[#25d366]' : 'text-cream-50/55'}`}>{isTyping ? 'typing…' : 'online'}</span>
              </span>
              <Icon name="video" className="size-[19px] shrink-0" />
              <Icon name="call" className="ml-2.5 size-[17px] shrink-0" />
              <Icon name="dots" className="ml-1.5 size-5 shrink-0" />
            </div>
            {/* Messages: newest at the bottom, older ones slide up and out */}
            <ol aria-live="polite" className="chat-wall relative flex min-h-0 flex-1 flex-col justify-end gap-4 overflow-hidden px-3 pt-10 pb-4">
              <li aria-hidden="true" className="absolute top-2.5 left-1/2 -translate-x-1/2 rounded-md bg-[#1f2c34] px-2.5 py-1 text-[10.5px] text-cream-50/60">Today</li>
              {list.slice(0, count).map((m) => (
                <Bubble key={`${filter}-${m.id}`} m={m} />
              ))}
              {isTyping && (
                <li aria-label="Typing" className="flex w-fit gap-1 rounded-2xl rounded-tl-sm bg-[#202c33] px-3.5 py-3">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="typing-dot size-1.5 rounded-full bg-cream-50/60" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </li>
              )}
            </ol>
            {/* Message bar: emoji, text box, attach, camera, and the mic button */}
            <div aria-hidden="true" className="flex items-center gap-1.5 px-2 pt-1 pb-3">
              <div className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-full bg-[#202c33] pr-3 pl-2.5 text-cream-50/55">
                <Icon name="emoji" className="size-5 shrink-0" />
                <span className="min-w-0 flex-1 truncate text-[13px] text-cream-50/40">Message</span>
                <Icon name="clip" className="size-[18px] shrink-0 -rotate-45" />
                <Icon name="camera" className="size-[19px] shrink-0" />
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#00a884] text-[#0b141a]">
                <Icon name="mic" className="size-5" />
              </span>
            </div>
          </div>
        </div>

        {/* Heading, the line that matters, filters and numbers */}
        <div className="order-1 flex flex-col lg:order-2">
          <p className="flex items-center gap-2 text-[11px] tracking-[0.4em] text-gold-300 uppercase">
            <span aria-hidden="true" className="size-2 rounded-full bg-[#25d366] shadow-[0_0_10px_#25d366]" />
            09 · Guest messages
          </p>
          <h2 id="reviews-title" className="mt-3 font-display text-[2.6rem] leading-[0.95] font-medium sm:text-6xl lg:text-[3.3rem] short:lg:text-[2.7rem]">
            Words that <em className="text-foil font-semibold">made our day</em>
          </h2>

          {/* The newest message, quoted big */}
          <figure className="relative mt-6 rounded-3xl border border-cream-50/10 bg-noir-950/50 p-6 pt-7 short:lg:mt-4 short:lg:p-5">
            <span aria-hidden="true" className="absolute -top-5 left-5 font-display text-[5rem] leading-none text-gold-400">“</span>
            <blockquote key={`${filter}-${current.id}`} className="rise min-h-[2lh] font-display text-[1.9rem] leading-[1.12] text-cream-50 sm:text-[2.2rem] lg:text-[2.35rem] short:lg:text-[2rem]">
              {current.highlight[0]}
              <em className="text-gold-300">{current.highlight[1]}</em>
              {current.highlight[2]}
            </blockquote>
            <figcaption className="mt-4 flex items-center gap-3 border-t border-cream-50/10 pt-4 short:lg:mt-3 short:lg:pt-3">
              <Avatar m={current} className="size-10 text-[15px] ring-2 ring-gold-400/70" />
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block text-[14px] text-cream-50">{current.name}</span>
                <span className="block truncate text-[12px] text-gold-300">{current.service}</span>
              </span>
              <span aria-label="5 out of 5" className="text-[15px] tracking-[0.15em] text-gold-400">★★★★★</span>
            </figcaption>
          </figure>

          {/* Filters, then every guest in the chat: tap one to jump to her message */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 short:lg:mt-4">
            <div role="group" aria-label="Show messages about" className="flex flex-wrap gap-1.5">
              {REVIEW_FILTERS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => pickFilter(f.key)}
                  aria-pressed={filter === f.key}
                  className={`h-9 rounded-full border px-3.5 text-[13px] transition-colors ${
                    filter === f.key ? 'border-gold-400 bg-gold-400 font-medium text-noir-950' : 'border-cream-50/20 text-cream-300 hover:border-cream-50/50 hover:text-cream-50'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div role="group" aria-label="Jump to a guest" className="flex -space-x-2">
              {list.map((m, i) => {
                const on = m.id === current.id
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => jumpTo(i)}
                    aria-label={`${m.name}, ${m.service}`}
                    aria-current={on ? 'true' : undefined}
                    className={`relative rounded-full ring-2 transition-transform hover:z-10 hover:-translate-y-0.5 ${on ? 'z-10 -translate-y-1 ring-gold-400' : 'ring-noir-900'}`}
                  >
                    <Avatar m={m} className="size-9 text-[13px]" />
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-5 border-t border-cream-50/10 pt-5 short:lg:mt-4 short:lg:pt-4">
            <dl className="grid w-full grid-cols-3 gap-4 sm:flex sm:w-auto sm:gap-7">
              {REVIEW_STATS.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-[1.75rem] leading-none font-semibold text-gold-100 short:lg:text-[1.5rem]">{s.value}</dd>
                  <dd className="mt-1.5 max-w-[8.5rem] text-[11.5px] leading-tight text-cream-300">{s.label}</dd>
                </div>
              ))}
            </dl>
            <a
              href={whatsappLink(`Hi ${SALON.fullName}, I'd like to book an appointment.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-gold-400 px-5 text-[13.5px] font-semibold text-noir-950 transition-colors hover:bg-gold-300"
            >
              <IconWhatsApp className="size-4" />
              Be our next story
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default GuestMessages
