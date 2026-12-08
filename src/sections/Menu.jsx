import { useState } from "react";
import {
  ArrowRight,
  CirclePlay,
  Home,
  Layers,
  Mail,
  MapPin,
  Phone,
  Puzzle,
  Ribbon,
  Route,
  Users,
  UsersRound,
} from "lucide-react";
import { IMG } from "../lib/images";
import { EMAIL, PHONE, menuLinks } from "../data/site";

/* Icons for the vertical nav list (keyed by section id) */
const navIcons = {
  home: Home,
  about: Ribbon,
  services: Layers,
  steps: Route,
  team: Users,
  contact: Mail,
};

/* The three photo cards in the centre of the menu */
const cards = [
  {
    title: "Services",
    desc: "Explore our Autism & ABA services",
    href: "#services",
    src: IMG.gymClimb,
    pos: "object-[70%_50%]",
    Icon: Puzzle,
  },
  {
    title: "Our Team",
    desc: "Meet the dedicated professionals",
    href: "#team",
    src: IMG.laura,
    pos: "object-[50%_12%]",
    Icon: UsersRound,
  },
  {
    title: "Get Started",
    desc: "Begin your journey with us",
    href: "#contact",
    src: IMG.treeRoom,
    pos: "object-[62%_50%]",
    Icon: CirclePlay,
  },
];

/* Soft waves behind the menu */
function MenuWaves() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <defs>
        <linearGradient id="mw-lime" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b7dd91" stopOpacity="0.95" />
          <stop offset="1" stopColor="#b7dd91" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="mw-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6f95c4" stopOpacity="0.22" />
          <stop offset="1" stopColor="#6f95c4" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* upper-right soft sweep */}
      <path
        d="M820 0C980 90 1180 70 1330 -10L1600 -10 1600 170C1450 120 1280 190 1120 150 990 118 900 70 820 0Z"
        fill="url(#mw-blue)"
      />
      <path
        d="M900 0C1040 70 1200 50 1380 -20"
        stroke="#9db9dc"
        strokeOpacity="0.18"
        strokeWidth="1.5"
      />
      {/* lower-left lime swoosh (thin ribbon, stays clear of the contact bar) */}
      <path
        d="M-20 585C70 610 170 665 270 712 330 738 390 752 450 758 360 760 250 730 160 688 90 656 30 640-20 636Z"
        fill="url(#mw-lime)"
        opacity="0.9"
      />
      {/* lower-right faint wave */}
      <path
        d="M980 930C1120 840 1300 880 1420 800 1500 748 1560 720 1620 730L1620 930Z"
        fill="url(#mw-blue)"
      />
    </svg>
  );
}

export function Menu({ open, active }) {
  const [hover, setHover] = useState(null);
  const current = hover ?? active ?? "home";

  return (
    <div
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open}
      data-lenis-prevent
      className={`menu fixed inset-0 z-[90] overflow-y-auto overflow-x-hidden text-white ${open ? "open" : ""}`}
    >
      <MenuWaves />
      {/* content scrolls underneath the fixed logo + close button: fade it out */}
      <div
        aria-hidden="true"
        className="pointer-events-none sticky top-0 z-20 -mb-[92px] h-[92px] bg-gradient-to-b from-[#1a2d49] via-[#1a2d49] via-65% to-transparent sm:-mb-[108px] sm:h-[108px] lg:hidden"
      />

      <div className="relative mx-auto flex min-h-full w-full max-w-[1480px] flex-col px-5 pb-6 pt-[104px] sm:px-8 sm:pt-[124px]">
        <div className="grid flex-1 items-center gap-10 py-4 lg:grid-cols-[minmax(250px,0.85fr)_minmax(0,1.95fr)_minmax(260px,0.9fr)] lg:gap-8 xl:gap-12">
          {/* ---- left: eyebrow, heading, paragraph ---- */}
          <div className="m-in order-1" style={{ "--i": 0 }}>
            <p className="flex items-center gap-4 text-[12px] font-semibold uppercase tracking-[0.34em] text-white/85">
              <span aria-hidden="true" className="h-[3px] w-12 rounded-full bg-lime" />
              Navigate our site
            </p>
            <h2 className="mt-7 text-[36px] font-extrabold leading-[1.1] tracking-[-0.015em] text-white sm:text-[44px] lg:text-[clamp(34px,3.1vw,52px)]">
              Autism &amp; ABA Support for Brighter Futures
            </h2>
            <p className="mt-6 max-w-[360px] text-[16px] leading-[1.7] text-white/85">
              Explore our services, meet our team, and see how we support
              individuals and families on their unique journey.
            </p>
          </div>

          {/* ---- centre: 3 tall photo cards ---- */}
          <div className="order-3 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:order-2 lg:h-[min(58vh,540px)] lg:min-h-[400px]">
            {cards.map((c, i) => (
              <a
                key={c.title}
                href={c.href}
                tabIndex={open ? 0 : -1}
                className="mcard m-in group relative block h-[300px] overflow-hidden sm:h-[380px] lg:h-full"
                style={{ "--i": i + 1 }}
              >
                <img
                  src={c.src}
                  alt=""
                  draggable={false}
                  className={`absolute inset-0 h-full w-full object-cover ${c.pos}`}
                />
                <span className="absolute inset-0 bg-gradient-to-b from-transparent via-[#14243a]/10 to-[#14243a]/95" />
                <span className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#14243a] via-[#14243a]/80 to-transparent" />
                <span className="absolute inset-x-5 bottom-5 block">
                  <c.Icon size={34} strokeWidth={1.6} className="text-lime" aria-hidden="true" />
                  <span className="mt-2 block text-[24px] font-bold leading-tight text-white">
                    {c.title}
                  </span>
                  <span className="mt-1.5 flex items-end justify-between gap-3">
                    <span className="max-w-[150px] text-[14px] leading-[1.35] text-white/85">
                      {c.desc}
                    </span>
                    <span
                      aria-hidden="true"
                      className="go grid h-10 w-10 flex-none place-items-center rounded-full border border-white/70 text-white"
                    >
                      <ArrowRight size={18} strokeWidth={2} />
                    </span>
                  </span>
                </span>
              </a>
            ))}
          </div>

          {/* ---- right: vertical nav list ---- */}
          <nav
            aria-label="Site menu"
            className="m-in order-2 lg:order-3 lg:border-l lg:border-white/15 lg:pl-8"
            style={{ "--i": 2 }}
            onMouseLeave={() => setHover(null)}
          >
            <ul className="mnav flex flex-col gap-1.5">
              {menuLinks.map((l) => {
                const Icon = navIcons[l.id];
                const on = current === l.id;
                return (
                  <li key={l.id}>
                    <a
                      href={`#${l.id}`}
                      tabIndex={open ? 0 : -1}
                      className={on ? "on" : ""}
                      onMouseEnter={() => setHover(l.id)}
                      onFocus={() => setHover(l.id)}
                      onBlur={() => setHover(null)}
                    >
                      <Icon className="ico" size={26} strokeWidth={1.6} aria-hidden="true" />
                      <span>{l.label}</span>
                      <ArrowRight className="arr" size={22} strokeWidth={2} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* ---- bottom: contact bar ---- */}
        <address
          className="m-in order-last mt-8 grid grid-cols-1 border-t border-white/20 pt-6 not-italic text-white sm:grid-cols-[1fr_1.4fr_1fr]"
          style={{ "--i": 5 }}
        >
          <a
            href={`mailto:${EMAIL}`}
            tabIndex={open ? 0 : -1}
            className="flex items-center gap-4 py-3 text-[16px] transition-colors duration-300 hover:text-lime sm:pr-6"
          >
            <Mail size={22} strokeWidth={1.6} className="flex-none" aria-hidden="true" />
            <span className="break-all">{EMAIL}</span>
          </a>
          <div className="flex items-center gap-4 border-white/15 py-3 text-[16px] sm:border-l sm:px-8">
            <MapPin size={22} strokeWidth={1.6} className="flex-none" aria-hidden="true" />
            <span>234 Industrial Way West, Eatontown, NJ 07724</span>
          </div>
          <a
            href={`tel:${PHONE.replace(/-/g, "")}`}
            tabIndex={open ? 0 : -1}
            className="flex items-center gap-4 border-white/15 py-3 text-[16px] transition-colors duration-300 hover:text-lime sm:border-l sm:pl-8"
          >
            <Phone size={22} strokeWidth={1.6} className="flex-none" aria-hidden="true" />
            <span>{PHONE}</span>
          </a>
        </address>
      </div>
    </div>
  );
}
