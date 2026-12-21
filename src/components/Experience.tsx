import SectionTitle from "@/components/SectionTitle";
import { experience } from "@/data/portfolio";

const Experience = () => (
  <section id="experience" className="wrap py-20 md:py-28">
    <SectionTitle eyebrow="Career" title="Where I've" accent="worked" />
    <ol className="relative mt-12 space-y-6 pl-8 md:pl-12">
      <li aria-hidden="true" className="absolute bottom-6 left-[7px] top-6 w-0.5 bg-gradient-to-b from-clay via-coral to-clay/10 md:left-[11px]" />
      {experience.map((job) => (
        <li key={`${job.title}-${job.period}`} className="reveal">
          <article className="entry card relative grid gap-x-12 gap-y-5 p-6 md:grid-cols-[13rem_1fr] md:p-9">
            <span
              aria-hidden="true"
              className="entry-dot absolute -left-[32px] top-9 h-4 w-4 rounded-full border-[3px] border-clay bg-background transition-colors md:-left-[44px] md:top-11"
            />
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] text-clay">{job.period}</p>
              <p className="mt-2 text-sm font-bold uppercase tracking-[0.12em] text-navy">{job.company}</p>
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
  </section>
);

export default Experience;
