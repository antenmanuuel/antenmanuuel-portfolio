import { education, experience } from "@/data/portfolio";

const Experience = () => (
  <section className="wrap grid gap-x-20 gap-y-16 py-16 md:py-24 lg:grid-cols-[7fr_4fr]">
    <div id="experience">
      <h2 className="heading reveal">Experience</h2>
      <ol className="relative mt-10 space-y-14 pl-8 md:pl-12">
        <li aria-hidden="true" className="absolute bottom-0 left-[7px] top-2 !mt-0 w-1 bg-coral" />
        {experience.map((job) => (
          <li key={`${job.title}-${job.period}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-8 top-1.5 h-[18px] w-[18px] rounded-full border-4 border-coral bg-white md:-left-12"
            />
            <div className="reveal">
              <p className="font-semibold text-primary">{job.period}</p>
              <h3 className="mt-1 text-2xl font-bold leading-tight">{job.title}</h3>
              <p className="mt-1 text-muted-foreground">
                {job.company}, {job.location}
              </p>
              <ul className="mt-4 max-w-prose list-disc space-y-2.5 pl-5 leading-relaxed marker:text-coral">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>

    <div id="education">
      <div className="lg:sticky lg:top-32">
        <h2 className="heading reveal">Education</h2>
        <div className="mt-10 space-y-10">
          {education.map((entry) => (
            <div key={entry.school} className="reveal">
              <p className="font-semibold text-primary">{entry.period}</p>
              <h3 className="mt-1 text-2xl font-bold leading-tight">{entry.school}</h3>
              <p className="mt-2">{entry.degree}</p>
              <p className="font-semibold">GPA: {entry.gpa}</p>
              <p className="text-muted-foreground">{entry.location}</p>
              {entry.coursework && (
                <>
                  <p className="mt-5 font-bold">Coursework</p>
                  <ul className="mt-2 space-y-1">
                    {entry.coursework.map((course) => (
                      <li key={course}>{course}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
