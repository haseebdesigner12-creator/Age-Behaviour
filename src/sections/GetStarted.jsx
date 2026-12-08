import { Reveal } from "../components/Reveal";
import { IMG } from "../lib/images";
import { Button, Pill } from "../components/ui";

export function GetStarted() {
  return (
    <section id="cta" className="bg-white py-20 md:py-28">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[0.8fr_1.5fr_0.8fr] lg:gap-12">
        <div className="order-1 grid grid-cols-2 gap-3 lg:contents">
          <Reveal variant="left" className="lg:order-1">
            <div className="gal overflow-hidden rounded-[24px] lg:-rotate-2">
              <img
                src={IMG.playRoom}
                alt="Play · Create · Grow therapy room"
                loading="lazy"
                className="h-[180px] w-full object-cover lg:h-[460px]"
              />
            </div>
          </Reveal>
          <Reveal
            variant="right"
            delay={0.12}
            className="lg:order-3 lg:translate-y-0"
          >
            <div className="gal overflow-hidden rounded-[24px] lg:rotate-2">
              <img
                src={IMG.gymSlide}
                alt="Sensory gym with a yellow slide"
                loading="lazy"
                className="h-[180px] w-full object-cover lg:h-[460px]"
              />
            </div>
          </Reveal>
        </div>
        <div className="order-2 flex flex-col items-center text-center lg:order-2">
          <Reveal>
            <Pill>Join with New Age Behavior</Pill>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 text-[40px] font-extrabold leading-[0.95] tracking-[-0.03em] text-navy sm:text-[80px] lg:whitespace-nowrap lg:text-[clamp(64px,7.4vw,108px)]">
              Get started
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-[520px] text-[17px] leading-[1.7] text-[#5a6675]">
              The conversation starts with you. We listen and will help you
              think things through, adding an unmatched level of care and
              expertise to your family’s journey.
            </p>
          </Reveal>
          <Reveal
            delay={0.24}
            className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
          >
            <Button
              href="#contact"
              variant="primary"
              arrow="lime"
              className="w-full justify-between sm:w-auto sm:justify-center"
            >
              fill out an inquiry
            </Button>
            <Button
              href="#contact"
              variant="secondary"
              arrow="navy"
              className="w-full justify-between sm:w-auto sm:justify-center"
            >
              contact us
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
