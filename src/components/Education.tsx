import SectionTitle from "@/components/SectionTitle";
import { education } from "@/data/portfolio";

const Education = () => (
  <section id="education" className="bg-parchment">
    <div className="wrap py-20 md:py-28">
      <SectionTitle eyebrow="Learning" title="Where I" accent="studied" />
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {education.map((entry) => (
          <article key={entry.school} className="reveal card p-6 md:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold tracking-[0.08em] text-clay">{entry.period}</p>
              <p className="rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">GPA {entry.gpa}</p>
            </div>
            <h3 className="mt-4 font-serif text-2xl font-bold leading-tight md:text-3xl">{entry.school}</h3>
            <p className="mt-2 font-medium">{entry.degree}</p>
            <p className="mt-1 text-sm text-muted-foreground">{entry.location}</p>
            {entry.coursework && (
              <>
                <p className="eyebrow mt-7 text-[11px]">Key coursework</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {entry.coursework.map((course) => (
                    <li key={course} className="chip">
                      {course}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
