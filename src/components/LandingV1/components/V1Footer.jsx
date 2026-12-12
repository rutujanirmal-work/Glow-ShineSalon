// Version 1 footer: logo, section links, Instagram, copyright, and the
// demo / Auto Appy credit line (keep this on every demo page).
import { SALON, SECTION_IDS } from "../../common/constants/siteInfo";

const YEAR = new Date().getFullYear();

const LINKS = [
  { label: "Services", id: SECTION_IDS.services },
  { label: "Transformations", id: SECTION_IDS.transformations },
  { label: "Artists", id: SECTION_IDS.artists },
  { label: "Book", id: SECTION_IDS.booking },
  { label: "Packages", id: SECTION_IDS.packages },
  { label: "Visit", id: SECTION_IDS.visit },
];

// On the demo these go to Auto Appy's pages (no Facebook page was found on
// autoappy.com, so that one goes to the website).
const SOCIAL = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/autoappy",
    icon: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5v.01",
  },
  {
    label: "Facebook",
    href: "https://autoappy.com",
    icon: "M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H9v3h2.5V21",
  },
];

function V1Footer() {
  return (
    <footer className="border-t border-gold-400/20 bg-noir-950 text-cream-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <a href="#" className="flex flex-col leading-none">
          <span className="font-display text-2xl text-cream-50">
            Glow <span className="text-gold-400">&amp;</span> Shine
          </span>
          <span className="mt-1 text-[10px] tracking-[0.35em] text-gold-300 uppercase">
            Salon · for her
          </span>
        </a>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className="transition-colors hover:text-cream-50"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex gap-2.5" aria-label="Social">
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full border border-gold-400/35 text-gold-300 transition-colors hover:border-gold-300 hover:bg-gold-400 hover:text-noir-950"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="size-[18px]"
                  >
                    <path d={s.icon} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-cream-50/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 text-[12px] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>
            © {YEAR} {SALON.fullName}
          </p>
          <p>
            Demo website. Website by{" "}
            <a
              href="https://autoappy.com"
              target="_blank"
              rel="noopener"
              className="font-medium text-gold-300 underline-offset-4 hover:text-gold-100 hover:underline"
            >
              Auto Appy →
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default V1Footer;
