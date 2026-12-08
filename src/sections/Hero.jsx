import { Button, Pill } from "../components/ui";
import { heroAvatars, heroPhotos } from "../data/content";

export function HeroMarquee() {
  const K = "GROW • LEARN • THRIVE • ";
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-b-[inherit]"
    >
      <div
        className="bg-marquee absolute left-0 top-[170px] select-none sm:top-[190px]"
        style={{
          animationDuration: "120s",
        }}
      >
        {[0, 1].map((q) => (
          <span
            className="font-cond whitespace-nowrap text-[150px] font-extrabold leading-none sm:text-[240px] lg:text-[300px]"
            style={{
              color: "transparent",
              WebkitTextStroke: "2px rgba(255,255,255,0.06)",
            }}
            key={q}
          >
            {K.repeat(3)}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative z-10 flow-root rounded-b-[24px] bg-navy pt-[128px] sm:pt-[170px] lg:rounded-b-[32px]"
    >
      <HeroMarquee />
      <div className="wrap relative flex flex-col items-center text-center">
        <div
          className="rise"
          style={{
            "--i": 0,
          }}
        >
          <Pill tone="dark">ABA Therapy in New Jersey</Pill>
        </div>
        <h1
          className="rise mt-7 max-w-[1020px] text-[44px] font-extrabold leading-[1.04] tracking-[-0.02em] text-white sm:text-[60px] lg:text-[76px]"
          style={{
            "--i": 1,
          }}
        >
          {"Personalized ABA Therapy for Children with "}
          <span className="text-lime">Autism</span>
        </h1>
        <p
          className="rise mt-6 max-w-[640px] text-[17px] leading-[1.6] text-white/80 sm:text-[19px]"
          style={{
            "--i": 2,
          }}
        >
          Supporting children and families across New Jersey with evidence-based
          behavioral therapy, in-home and clinic programs, and parent guidance.
        </p>
        <div
          className="rise mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
          style={{
            "--i": 3,
          }}
        >
          <Button
            href="#contact"
            variant="hero"
            arrow="navy"
            full={!0}
            className="w-full justify-between sm:w-auto sm:justify-center"
          >
            Book a Free Consultation
          </Button>
          <Button
            href="#services"
            variant="ghost"
            full={!0}
            className="w-full sm:w-auto"
          >
            Explore Our Services
          </Button>
        </div>
        <div
          className="rise mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 text-white"
          style={{
            "--i": 4,
          }}
        >
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3" aria-hidden="true">
              {heroAvatars.map((K) => (
                <img
                  src={K.src}
                  alt=""
                  className="h-11 w-11 rounded-full border-2 border-navy object-cover object-top"
                  key={K.alt}
                />
              ))}
            </div>
            <p className="max-w-[300px] text-left text-[14px] font-medium leading-snug text-white/90 sm:max-w-none">
              50+ professionals • 3 centers across New Jersey • Since 2017
            </p>
          </div>
          <p className="flex items-center gap-2 text-[14px] font-medium text-white/90">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="#B7DD91"
              aria-hidden="true"
            >
              <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.5 2.7 5 6.1 5c2 0 3.4 1.1 4.2 2.4h3.4C14.5 6.1 15.9 5 17.9 5c3.4 0 5.2 3.5 3.7 6.8C19.5 16.4 12 21 12 21Z" />
            </svg>
            Warm, caring, and family-first
          </p>
        </div>
      </div>
      <div className="wrap relative mt-14 -mb-10 md:mt-20 md:-mb-20">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {heroPhotos.map((K, q) => (
            <figure
              className="rise-photo gal group relative h-[240px] overflow-hidden rounded-[24px] shadow-[0_30px_60px_-24px_rgba(15,25,40,0.55)] md:h-[320px]"
              style={{
                "--i": q,
              }}
              key={K.label}
            >
              <img
                src={K.src}
                alt={K.alt}
                className="h-full w-full object-cover"
              />
              <figcaption className="cap absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-navy shadow-md">
                {K.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
