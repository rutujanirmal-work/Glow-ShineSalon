// Version 3, section 9: "The feedback pile". Guest feedback cards left at
// the front desk, piled a little crooked. The top card shows stars, the
// handwritten-style review, name, service, date and "Verified visit"; a
// Polaroid of the finished look is clipped to it and the salon's reply sits
// on a sticky note. "Next" (or a click on the card) slides the top card off
// and tucks it under the pile; it also moves on by itself every few seconds
// while on screen, paused on hover or focus, off for reduced motion.
// Built from research: photos, written text, a verified label and owner
// replies are what make a review trusted.
import { useEffect, useRef, useState } from "react";
import { SECTION_IDS } from "../../common/constants/siteInfo";
import { RATING, REVIEWS } from "../constants/reviewsContent";
import { baSrc } from "../constants/beforeAfterContent";

const STEP_MS = 4500;
const OUT_MS = 420;
const TILT = [-2.5, 3, -4, 1.5, -1, 4, -3, 2];

function Stars({ n }) {
  return (
    <span
      className="text-[15px] tracking-[0.12em] text-clay-500"
      aria-label={`${n} out of 5 stars`}
    >
      {"★".repeat(n)}
      <span className="text-sand-300">{"★".repeat(5 - n)}</span>
    </span>
  );
}

function Card({ r, top }) {
  return (
    <div className="relative h-full min-h-[340px] rounded-[3px] bg-[#fdfbf7] p-6 shadow-[0_18px_40px_-22px_rgb(34_37_27/0.55)] ring-1 ring-sand-300 sm:p-7 lg:short:p-5">
      {/* Card header, like a printed form */}
      <div className="flex items-center justify-between border-b border-dashed border-sand-300 pb-2 text-[12px] text-olive-600">
        <span>Glow &amp; Shine · Guest card</span>
        <span className="tabular-nums">{r.date}</span>
      </div>

      {/* Polaroid of the look, clipped on */}
      <div className="absolute -top-5 right-5 w-[34%] max-w-[150px] rotate-[5deg] bg-white p-1.5 pb-7 shadow-[0_10px_22px_-12px_rgb(34_37_27/0.6)] sm:right-7">
        <img
          src={baSrc(r.look, "after")}
          alt={top ? `${r.name}'s ${r.service}` : ""}
          width="640"
          height="800"
          loading="lazy"
          className="aspect-[4/5] w-full object-cover"
        />
        <span className="absolute bottom-1.5 left-0 w-full text-center font-display text-[13px] text-olive-800 italic">
          {r.service}
        </span>
        {/* paper clip */}
        <svg
          viewBox="0 0 16 44"
          className="absolute -top-4 left-4 h-10 w-4 text-olive-600"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M5 30 V8 a3.5 3.5 0 0 1 7 0 V34 a5 5 0 0 1 -10 0 V12" />
        </svg>
      </div>

      <div className="pb-12 sm:pr-[40%] sm:pb-0">
        <div className="mt-4 pr-[38%] sm:pr-0">
          <Stars n={r.stars} />
          <p className="mt-1 text-[12px] font-semibold text-emerald-700">
            ✓ Verified visit
          </p>
        </div>
        <p className="mt-14 font-display text-[1.45rem] sm:mt-4 leading-[1.25] text-olive-950 italic sm:text-[1.75rem] lg:short:mt-3 lg:short:text-[1.45rem]">
          “{r.text}”
        </p>
        <p className="mt-4 text-[14px] text-olive-800 lg:short:mt-3">
          <span className="font-semibold text-olive-950">{r.name}</span>
          <br />
          {r.service} with {r.stylist}
        </p>
      </div>

      {/* Salon's reply on a sticky note (top card only) */}
      {top && (
        <div className="absolute right-[6%] -bottom-7 w-48 -rotate-[3deg] bg-[#f7e6c4] px-3.5 py-3 shadow-[0_10px_18px_-12px_rgb(34_37_27/0.6)] sm:right-8">
          <p className="text-[11px] font-semibold text-clay-600">
            Reply from {r.stylist}
          </p>
          <p className="font-display text-[1.05rem] leading-snug text-olive-950 italic">
            {r.reply}
          </p>
        </div>
      )}
    </div>
  );
}

function FeedbackPile() {
  const [order, setOrder] = useState(() => REVIEWS.map((_, i) => i));
  const [leaving, setLeaving] = useState(false);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  const next = () => {
    if (leaving) return;
    setLeaving(true);
    setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setLeaving(false);
    }, OUT_MS);
  };
  const prev = () => setOrder((o) => [o.at(-1), ...o.slice(0, -1)]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.4,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (
      !inView ||
      paused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const t = setTimeout(next, STEP_MS);
    return () => clearTimeout(t);
  });

  const current = REVIEWS[order[0]];
  const shown = order.slice(0, 4);

  return (
    <section
      ref={ref}
      id={SECTION_IDS.reviews}
      aria-labelledby="pile-title"
      className="relative overflow-x-clip bg-sand-200 py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[92px] lg:pb-6 lg:short:pt-[84px] lg:short:pb-4"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-5 sm:px-8 lg:min-h-0 lg:flex-1 lg:flex-row lg:items-center lg:gap-16">
        {/* Left: title and the score */}
        <div className="lg:w-[34%] lg:shrink-0">
          <h2
            id="pile-title"
            className="font-display text-[2.8rem] leading-[0.92] font-medium text-olive-950 sm:text-6xl lg:text-[3.4rem] lg:short:text-[2.8rem]"
          >
            Left at the
            <br /> <em className="font-semibold text-clay-500">front desk</em>.
          </h2>
          <p className="mt-3 max-w-xs text-[14px] text-olive-600">
            Guests fill a card after every visit. These are the latest on the
            pile.
          </p>

          <div className="mt-8 flex items-end gap-4 lg:short:mt-6">
            <span className="font-display text-[4.5rem] leading-[0.8] text-olive-950 lg:short:text-[3.8rem]">
              {RATING.score}
            </span>
            <span className="pb-1 text-[13px] leading-snug text-olive-600">
              <span className="text-[15px] tracking-[0.12em] text-clay-500">
                ★★★★★
              </span>
              <br />
              {RATING.count} {RATING.source}
            </span>
          </div>

          <div className="mt-8 flex items-center gap-3 lg:short:mt-6">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous card"
              className="grid size-11 place-items-center rounded-full border border-olive-950/25 text-olive-950 transition-colors hover:border-olive-950"
            >
              ←
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next card"
              className="grid size-11 place-items-center rounded-full bg-clay-500 text-white transition-colors hover:bg-clay-600"
            >
              →
            </button>
            <span className="ml-2 text-[13px] text-olive-600 tabular-nums">
              {String(order[0] + 1).padStart(2, "0")} /{" "}
              {String(REVIEWS.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Right: the pile */}
        <div
          className="relative mx-auto w-full max-w-[600px] pt-6 pb-10 lg:mr-auto lg:ml-0"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <p className="sr-only" aria-live="polite">
            {current.name}: {current.text}
          </p>
          <div className="grid">
            {shown
              .map((idx, depth) => {
                const top = depth === 0;
                const out = top && leaving;
                return (
                  <div
                    key={idx}
                    aria-hidden={!top}
                    onClick={top ? next : undefined}
                    className={`col-start-1 row-start-1 transition-[transform,opacity] ease-out ${top ? "cursor-pointer" : "pointer-events-none"}`}
                    style={{
                      zIndex: 10 - depth,
                      transitionDuration: `${OUT_MS}ms`,
                      transform: out
                        ? "translate(115%, -6%) rotate(14deg)"
                        : `translate(${depth * 6}px, ${depth * 7}px) rotate(${top ? TILT[idx] / 2.5 : TILT[idx]}deg)`,
                      opacity: out ? 0 : 1,
                    }}
                  >
                    <Card r={REVIEWS[idx]} top={top} />
                  </div>
                );
              })
              .reverse()}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeedbackPile;
