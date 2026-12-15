// Version 3, section 8: "What touches you". Left: the info. The product
// you point at (brand, what it is for, which services use it), then the
// hygiene rules. Right: six product photos in a 3x2 grid, every tile the
// same shape: square with only the bottom-right corner rounded. Brand
// names are text; the photos are unbranded stand-ins.
import { useState } from "react";
import { SECTION_IDS } from "../../common/constants/siteInfo";
import {
  BRANDS,
  HYGIENE,
  PRODUCTS,
  productSrc,
  productSrcSet,
} from "../constants/productsContent";

function WhatTouchesYou() {
  const [active, setActive] = useState(PRODUCTS[0].id);
  const p = PRODUCTS.find((x) => x.id === active);

  return (
    <section
      id={SECTION_IDS.standards}
      aria-labelledby="touch-title"
      className="relative bg-white py-16 sm:py-20 lg:flex lg:h-svh lg:max-h-[860px] lg:min-h-[600px] lg:flex-col lg:pt-[92px] lg:pb-6 lg:short:pt-[84px] lg:short:pb-4"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col px-5 sm:px-8 lg:min-h-0 lg:flex-1">
        <div className="flex flex-col gap-10 lg:min-h-0 lg:flex-1 lg:flex-row lg:items-center lg:gap-14">
          {/* Left: info */}
          <div className="lg:w-[36%] lg:shrink-0">
            <h2
              id="touch-title"
              className="font-display text-[2.8rem] leading-[0.92] font-medium text-olive-950 sm:text-6xl lg:text-[3.4rem] lg:short:text-[2.8rem]"
            >
              What <em className="font-semibold text-clay-500">touches</em> you.
            </h2>
            <p className="mt-3 max-w-sm text-[14px] text-olive-600">
              Brands you already trust, and tools no one used before you.
            </p>

            <div
              key={p.id}
              className="v3-in mt-7 border-l-2 border-clay-500 pl-4 lg:short:mt-5"
            >
              <p className="text-[13px] font-semibold text-clay-500">
                {p.brand}
              </p>
              <p className="font-display text-[1.9rem] leading-tight text-olive-950">
                {p.name}
              </p>
              <p className="mt-1 text-[14px] text-olive-800">{p.for}</p>
              <p className="mt-1 text-[13px] text-olive-600">
                Used in · {p.used}
              </p>
            </div>

            <ul className="mt-7 space-y-2.5 border-t border-sand-300 pt-5 lg:short:mt-5 lg:short:space-y-1.5 lg:short:pt-4">
              {HYGIENE.map((h) => (
                <li
                  key={h}
                  className="flex items-baseline gap-3 text-[14px] text-olive-800"
                >
                  <span className="text-clay-500" aria-hidden="true">
                    ✓
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: 3x2 product grid */}
          <ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:ml-auto lg:w-[min(100%,calc((100svh-240px)*1.5))] lg:gap-x-5 lg:gap-y-4">
            {PRODUCTS.map((x) => {
              const on = x.id === active;
              return (
                <li key={x.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(x.id)}
                    onFocus={() => setActive(x.id)}
                    onClick={() => setActive(x.id)}
                    aria-pressed={on}
                    className="group block w-full text-left outline-none"
                  >
                    <span
                      className={`block overflow-hidden rounded-br-[2.25rem] bg-sand-200 transition-shadow ${
                        on
                          ? "ring-2 ring-clay-500 ring-offset-2"
                          : "group-focus-visible:ring-2 group-focus-visible:ring-olive-600 group-focus-visible:ring-offset-2"
                      }`}
                    >
                      <img
                        src={productSrc(x.id)}
                        srcSet={productSrcSet(x.id)}
                        sizes="(min-width: 1024px) 220px, (min-width: 640px) 30vw, 45vw"
                        alt={`${x.brand} ${x.name}`}
                        width="560"
                        height="560"
                        loading="lazy"
                        className={`aspect-square w-full object-cover transition-transform duration-500 ${on ? "scale-[1.04]" : "group-hover:scale-[1.04]"}`}
                      />
                    </span>
                    <span className="mt-2 block text-[12px] font-semibold text-clay-500">
                      {x.brand}
                    </span>
                    <span className="block text-[14px] leading-snug text-olive-950">
                      {x.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Brands on the shelf */}
        <div className="mt-10 flex flex-col gap-2 border-t border-sand-300 pt-4 sm:flex-row sm:items-baseline sm:gap-6 lg:mt-4 lg:short:pt-3">
          <p className="shrink-0 text-[13px] font-semibold text-olive-600">
            On our shelf
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 font-display text-[1.25rem] leading-snug text-olive-950 italic">
            {BRANDS.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default WhatTouchesYou;
