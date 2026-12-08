import { Reveal } from "../components/Reveal";
import { Pill } from "../components/ui";
import { peekPhotos } from "../data/content";

export function Peek() {
  return (
    <section id="peek" className="relative bg-white pb-24 pt-24 md:pb-32 md:pt-32">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <Pill>Peek Inside</Pill>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 max-w-[760px] text-[36px] font-extrabold leading-[1.05] tracking-[-0.02em] text-navy md:text-[56px]">
                A look inside our therapy spaces
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <p className="max-w-[420px] text-[17px] leading-[1.65] text-ink/70">
              Sensory gyms, calm rooms and bright classrooms — the places where
              children build skills, confidence and independence.
            </p>
          </Reveal>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-12">
          {peekPhotos.map((K, q) => (
            <Reveal
              delay={(q % 3) * 0.08}
              variant="scale"
              className={K.span}
              key={K.label}
            >
              <figure
                className={`gal relative overflow-hidden rounded-[24px] ${K.h}`}
              >
                <img
                  src={K.src}
                  alt={K.label}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-navy/35 to-transparent opacity-70" />
                <figcaption className="cap absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-navy shadow-md">
                  {K.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
