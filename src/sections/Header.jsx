import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PHONE, navLinks, sectionIds } from "../data/site";
import { ArrowUpRight, Logo } from "../components/ui";

export function useActiveSection() {
  const [K, q] = useState(null);
  return (
    useEffect(() => {
      let p = 0;
      const s = () => {
          p = 0;
          const I = window.innerHeight * 0.4;
          let Y = null;
          for (const W of sectionIds) {
            const R = document.getElementById(W);
            R && R.getBoundingClientRect().top <= I && (Y = W);
          }
          const G = navLinks.some((W) => W.id === Y) ? Y : null;
          q((W) => (W === G ? W : G));
        },
        Q = () => {
          p || (p = requestAnimationFrame(s));
        };
      return (
        s(),
        window.addEventListener("scroll", Q, {
          passive: !0,
        }),
        window.addEventListener("resize", Q),
        () => {
          (window.removeEventListener("scroll", Q),
            window.removeEventListener("resize", Q),
            p && cancelAnimationFrame(p));
        }
      );
    }, []),
    K
  );
}

export function Header({ open: K, onToggle: q, active: p }) {
  const s = useRef(null),
    Q = useRef({}),
    [I, Y] = useState({
      left: 0,
      width: 0,
      show: !1,
    });
  return (
    useLayoutEffect(() => {
      const G = () => {
        const W = s.current,
          R = p ? Q.current[p] : null;
        if (!W || !R) {
          Y((B) => ({
            ...B,
            show: !1,
          }));
          return;
        }
        Y({
          left: R.offsetLeft,
          width: R.offsetWidth,
          show: !0,
        });
      };
      return (
        G(),
        window.addEventListener("resize", G),
        document.fonts?.ready.then(G),
        () => window.removeEventListener("resize", G)
      );
    }, [p]),
    (
      <header
        className="fixed inset-x-3 top-3 z-[100] mx-auto max-w-[1480px] sm:inset-x-6 sm:top-4"
        style={{
          animation: "rise 0.9s var(--ease) both",
        }}
      >
        <div
          className="flex h-[68px] items-center justify-between gap-3 rounded-[20px] border pl-3.5 pr-2.5 transition-[box-shadow,background-color,border-color] sm:pr-3 duration-500 sm:h-[76px] sm:pl-6"
          style={{
            boxShadow: K ? "none" : "0 18px 40px -18px rgba(20,30,45,0.55)",
            /* menu open: the pill disappears, only logo + close button stay */
            backgroundColor: K ? "rgba(55,73,95,0)" : "#37495f",
            borderColor: K ? "rgba(255,255,255,0)" : "rgba(255,255,255,0.15)",
          }}
        >
          <a
            href="#home"
            aria-label="New Age Behavior — home"
            className="flex-none rounded-lg"
          >
            <Logo className="h-[30px] sm:h-[44px]" />
          </a>
          <nav
            aria-label="Primary"
            aria-hidden={K}
            inert={K}
            className={`hidden flex-1 justify-center transition-opacity duration-300 min-[1180px]:flex ${K ? "pointer-events-none opacity-0" : "opacity-100"}`}
          >
            <div ref={s} className="relative flex gap-8">
              {navLinks.map((G) => (
                <a
                  href={`#${G.id}`}
                  ref={(W) => {
                    Q.current[G.id] = W;
                  }}
                  aria-current={p === G.id ? "true" : void 0}
                  className="nav-link"
                  key={G.id}
                >
                  {G.label}
                </a>
              ))}
              <span
                aria-hidden="true"
                className="nav-indicator"
                style={{
                  left: I.left,
                  width: I.width,
                  opacity: I.show ? 1 : 0,
                }}
              />
            </div>
          </nav>
          <div className="ml-auto flex items-center gap-2.5 sm:gap-4">
            <a
              href={`tel:${PHONE.replace(/-/g, "")}`}
              tabIndex={K ? -1 : 0}
              className={`hidden items-center gap-2.5 whitespace-nowrap rounded-lg text-[16px] font-bold text-white transition-opacity duration-400 hover:text-lime min-[1360px]:flex ${K ? "pointer-events-none opacity-0" : "opacity-100"}`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="#B7DD91"
                aria-hidden="true"
              >
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
              </svg>
              {PHONE}
            </a>
            <a
              href="#contact"
              tabIndex={K ? -1 : 0}
              className={`group flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-lime pl-3.5 pr-1 text-[14px] sm:h-12 sm:gap-2 sm:pl-5 sm:pr-1.5 sm:text-[15px] font-semibold text-navy transition-all duration-500 hover:-translate-y-0.5 hover:bg-[#c6e8a6] ${K ? "pointer-events-none translate-x-3 opacity-0" : "opacity-100"}`}
              style={{
                transitionTimingFunction: "var(--ease)",
              }}
            >
              get started
              <span className="grid h-8 w-8 place-items-center rounded-full bg-navy text-white transition-transform duration-500 group-hover:scale-110 sm:h-9 sm:w-9">
                <ArrowUpRight size={16} />
              </span>
            </a>
            <button
              type="button"
              onClick={q}
              aria-label={K ? "Close menu" : "Open menu"}
              aria-expanded={K}
              aria-controls="site-menu"
              className="group relative grid h-11 w-11 flex-none place-items-center rounded-2xl border transition-all duration-500 hover:scale-105 sm:h-14 sm:w-14"
              style={{
                background: K ? "transparent" : "#fff",
                borderColor: K ? "rgba(255,255,255,0.55)" : "#fff",
                borderRadius: K ? "50%" : undefined,
                transitionTimingFunction: "var(--ease)",
              }}
            >
              <span
                className="absolute left-1/2 top-1/2 block h-[2.5px] w-6 rounded-full transition-all duration-500"
                style={{
                  background: K ? "#fff" : "#000",
                  transform: `translate(-50%, ${K ? "0" : "-4px"}) rotate(${K ? "45deg" : "0"})`,
                  transitionTimingFunction: "var(--ease)",
                }}
              />
              <span
                className="absolute left-1/2 top-1/2 block h-[2.5px] w-6 rounded-full transition-all duration-500"
                style={{
                  background: K ? "#fff" : "#000",
                  transform: `translate(-50%, ${K ? "0" : "4px"}) rotate(${K ? "-45deg" : "0"})`,
                  transitionTimingFunction: "var(--ease)",
                }}
              />
            </button>
          </div>
        </div>
      </header>
    )
  );
}
