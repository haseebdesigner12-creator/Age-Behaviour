import { Reveal } from "../components/Reveal";
import { IMG } from "../lib/images";
import { Button, Pill } from "../components/ui";
import { aboutStats } from "../data/content";

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-x-clip bg-white pb-24 pt-8 md:pb-32"
    >
      <div className="wrap grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-24">
        <div className="relative mb-14 lg:mb-0">
          <Reveal variant="left">
            <div className="gal overflow-hidden rounded-[24px] shadow-[0_30px_60px_-30px_rgba(20,30,45,0.45)]">
              <img
                src={IMG.classroomRug}
                alt="Therapy classroom with a small table, rug and a “be Adventurous” wall"
                className="h-[360px] w-full object-cover sm:h-[520px]"
              />
            </div>
          </Reveal>
          <Reveal
            variant="scale"
            delay={0.25}
            className="absolute -bottom-12 right-0 w-[56%] sm:-bottom-14 sm:right-[-4%]"
          >
            <div className="gal overflow-hidden rounded-[24px] border-[6px] border-white shadow-[0_24px_50px_-18px_rgba(20,30,45,0.5)]">
              <img
                src={IMG.gymClimb}
                alt="Sensory gym with a blue climbing frame and yellow slide"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal
            variant="scale"
            delay={0.45}
            className="absolute -bottom-8 left-3 sm:left-[-14px]"
          >
            <div
              className="grid h-[104px] w-[132px] -rotate-[8deg] place-items-center transition-transform duration-700 hover:rotate-[-2deg] hover:scale-110"
              style={{
                transitionTimingFunction: "var(--ease)",
              }}
            >
              <svg
                viewBox="0 0 132 104"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <path
                  d="M66 3C93 0 124 14 128 44c4 29-15 56-47 57-30 1-77 6-77-35C4 28 34 6 66 3Z"
                  fill="#B7DD91"
                />
              </svg>
              <span className="font-cond relative text-[30px] font-bold uppercase tracking-wide text-navy">
                Playful
              </span>
            </div>
          </Reveal>
        </div>
        <div>
          <Reveal>
            <Pill>About Us</Pill>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 text-[36px] font-extrabold leading-[1.06] tracking-[-0.02em] text-black md:text-[52px]">
              Transforming Lives Through ABA Therapy
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-[620px] text-[17px] leading-[1.75] text-ink/80">
              At New Age Behavior, we provide individualized Applied Behavior
              Analysis (ABA) therapy designed to empower children with autism to
              develop essential life skills. Our mission is to help children
              gain confidence, independence, and meaningful social connections,
              while equipping parents with the strategies they need to reinforce
              growth at home and school. Every program is tailored to each
              child’s unique strengths, challenges, and interests, focusing on
              communication, social interaction, emotional regulation, and daily
              living skills. Through evidence-based ABA techniques and a
              compassionate, child-centered approach, we create an environment
              where children feel supported, understood, and motivated to reach
              their full potential.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <dl className="mt-8 grid max-w-[520px] grid-cols-3 gap-4 border-y border-navy/15 py-5">
              {aboutStats.map((K) => (
                <div key={K.v}>
                  <dt className="font-cond text-[40px] font-extrabold leading-none text-navy">
                    {K.k}
                  </dt>
                  <dd className="mt-1 text-[13px] font-medium leading-tight text-ink/65">
                    {K.v}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.3} className="mt-9">
            <Button
              href="#contact"
              variant="primary"
              arrow="lime"
              full={!0}
              className="w-full justify-between sm:w-auto sm:justify-center"
            >
              + Sign up today
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
