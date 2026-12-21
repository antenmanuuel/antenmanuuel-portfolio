import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { TrainFront } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { experience, nextStop, profile } from "@/data/portfolio";

// three.js loads only on large screens, once the section comes near.
const ExperienceRide3D = lazy(() => import("@/components/ExperienceRide3D"));

const lineBadge = (
  <p className="inline-flex items-center gap-2 rounded-full bg-cta py-1.5 pl-2 pr-4 text-xs font-bold uppercase tracking-[0.12em] text-navy">
    <TrainFront aria-hidden="true" className="h-4 w-4" />
    Career Line
  </p>
);

// The line starts at the open "next stop", then runs back through each job.
const stations = [nextStop, ...experience];

// Shown in the panel while the 3D ride loads, or if WebGL is unavailable.
const stationList = (
  <div className="flex h-full flex-col justify-center gap-4 p-8">
    {stations.map((job) => (
      <p key={`${job.title}-${job.period}`} className="flex items-center gap-3 font-semibold">
        <span aria-hidden="true" className="h-4 w-4 shrink-0 rounded-full border-4 border-navy bg-white" />
        {job.company}
      </p>
    ))}
  </div>
);

const Experience = () => {
  const section = useRef<HTMLElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const progress = useRef(0);
  const [large, setLarge] = useState(false);
  const [near, setNear] = useState(false);

  // The 3D ride is for large screens only; smaller ones keep the 2D route map.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setLarge(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          watch.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );
    if (section.current) watch.observe(section.current);
    return () => watch.disconnect();
  }, []);

  // Which station the reader is at: the card whose middle has passed 45% of the screen,
  // plus how far they are toward the next one.
  useEffect(() => {
    if (!large) return;
    const update = () => {
      const line = window.innerHeight * 0.45;
      const middles = cards.current.map((card) => {
        const box = card!.getBoundingClientRect();
        return box.top + box.height / 2;
      });
      let value = 0;
      for (let i = 0; i < middles.length - 1; i++) {
        if (line >= middles[i]) value = i + Math.min(1, (line - middles[i]) / (middles[i + 1] - middles[i]));
      }
      progress.current = value;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [large]);

  return (
    <section id="experience" ref={section} className="wrap py-20 md:py-28">
      <SectionTitle eyebrow="Career" title="Where I've" accent="worked" />
      <div className="mt-12 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-10">
        {/* The ride: a 3D L train that moves to the station of the card being read. */}
        <div className="hidden lg:block">
          <div className="card sticky top-28 h-[min(64vh,560px)] overflow-hidden">
            {large && near ? (
              <Suspense fallback={stationList}>
                <ExperienceRide3D stations={stations} progress={progress} fallback={stationList} />
              </Suspense>
            ) : (
              stationList
            )}
            <p className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-background/85 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <TrainFront aria-hidden="true" className="h-4 w-4 text-cta" />
              Scroll to ride
            </p>
          </div>
        </div>

        <div>
          {/*
            Drawn like a CTA "L" map: a line badge, a Blue Line track, and each job as a station.
            On large screens the 3D ride takes its place, so the map is hidden there.
          */}
          <div className="lg:hidden">{lineBadge}</div>
          <ol className="mt-6 space-y-6 pl-8 md:pl-12 lg:mt-0 lg:pl-0">
            {/* The open station at the head of the line: where I'm headed next. */}
            <li className="reveal relative">
              <span
                aria-hidden="true"
                className="absolute -left-[23px] -top-6 h-[70px] w-1.5 bg-cta md:-left-[33px] md:h-[78px] lg:hidden"
              />
              <span
                aria-hidden="true"
                className="absolute -left-[23px] top-[46px] h-[calc(100%+1.5rem)] w-1.5 bg-cta md:-left-[33px] md:top-[54px] lg:hidden"
              />
              <article
                ref={(el) => (cards.current[0] = el)}
                className="relative rounded-3xl border-2 border-dashed border-cta/60 p-6 md:p-9"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[30px] top-9 h-5 w-5 rounded-full border-4 border-cta bg-background md:-left-[40px] md:top-11 lg:hidden"
                />
                <p className="eyebrow text-[11px]">Next stop</p>
                <h3 className="mt-3 font-serif text-2xl font-bold leading-tight md:text-[1.65rem]">
                  Your team, <em className="accent">{nextStop.period.toLowerCase()}</em>
                </h3>
                <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">
                  <strong className="font-semibold text-foreground">{nextStop.location}.</strong> {nextStop.summary}
                </p>
                <a href={`mailto:${profile.email}`} className="button button-solid mt-6">
                  Get in touch
                </a>
              </article>
            </li>
            {experience.map((job, index) => (
              <li key={`${job.title}-${job.period}`} className="reveal relative">
                {/* Track from this station to the next one. */}
                {index < experience.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -left-[23px] top-[46px] h-[calc(100%+1.5rem)] w-1.5 bg-cta md:-left-[33px] md:top-[54px] lg:hidden"
                  />
                )}
                <article
                  ref={(el) => (cards.current[index + 1] = el)}
                  className="entry card relative grid gap-x-12 gap-y-5 p-6 md:grid-cols-[13rem_1fr] md:p-9 lg:grid-cols-1"
                >
                  <span
                    aria-hidden="true"
                    className="entry-dot absolute -left-[30px] top-9 h-5 w-5 rounded-full border-4 border-navy bg-white transition-colors md:-left-[40px] md:top-11 lg:hidden"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.08em] text-clay">{job.period}</p>
                    <p className="mt-2 text-sm font-bold uppercase tracking-[0.12em] text-ink">{job.company}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{job.location}</p>
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold leading-tight md:text-[1.65rem]">{job.title}</h3>
                    <ul className="mt-4 max-w-prose space-y-2.5 leading-relaxed text-muted-foreground">
                      {job.points.map((point) => (
                        <li key={point} className="relative pl-5">
                          <span aria-hidden="true" className="absolute left-0 top-[0.05rem] text-clay">
                            ▸
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
