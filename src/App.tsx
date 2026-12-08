// @ts-nocheck — section components are plain JSX modules (ported from the original design)
import { useCallback, useEffect, useState } from "react";
import { initLenis, lockScroll, scrollToId } from "./lib/scroll";
import { Header, useActiveSection } from "./sections/Header";
import { Menu } from "./sections/Menu";
import { Hero } from "./sections/Hero";
import { Marquee } from "./sections/Marquee";
import { About } from "./sections/About";
import { Services } from "./sections/Services";
import { Steps } from "./sections/Steps";
import { Team } from "./sections/Team";
import { Peek } from "./sections/Peek";
import { Faq } from "./sections/Faq";
import { Contact } from "./sections/Contact";
import { GetStarted } from "./sections/GetStarted";
import { Footer } from "./sections/Footer";

export default function App() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  // smooth scrolling
  useEffect(() => initLenis(), []);

  // lock background scroll while the menu is open
  useEffect(() => {
    lockScroll(open);
    return () => lockScroll(false);
  }, [open]);

  // ESC closes the menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // in-page links: close the menu (if open) and smooth-scroll to the section
  const onLinkClick = useCallback(
    (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = e.target.closest?.("a[href^='#']");
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      if (!id) return;
      e.preventDefault();
      if (open) {
        setOpen(false);
        lockScroll(false);
        window.setTimeout(() => scrollToId(id), 60);
      } else {
        scrollToId(id);
      }
    },
    [open],
  );

  useEffect(() => {
    document.addEventListener("click", onLinkClick);
    return () => document.removeEventListener("click", onLinkClick);
  }, [onLinkClick]);

  return (
    <>
      <a
        href="#about"
        className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-white px-5 py-3 font-semibold text-navy transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header open={open} onToggle={() => setOpen((v) => !v)} active={active} />
      <Menu open={open} active={active} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Steps />
        <Team />
        <Peek />
        <Faq />
        <Contact />
        <GetStarted />
      </main>
      <Footer />
    </>
  );
}
