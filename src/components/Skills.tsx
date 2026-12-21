import SectionTitle from "@/components/SectionTitle";
import { skills } from "@/data/portfolio";

const Skills = () => (
  <section id="skills" className="wrap py-20 md:py-28">
    <SectionTitle
      eyebrow="Toolkit"
      title="Skills on the"
      accent="board"
      intro="What I reach for at work and in my own projects, pinned up and still growing."
    />
    {/* Each category is a paper note, tilted a little and pinned at the top. */}
    <ul className="board mx-auto mt-16 grid max-w-sm gap-x-8 gap-y-14 sm:max-w-none sm:grid-cols-2 lg:grid-cols-4">
      {skills.map((group) => (
        <li key={group.category} className="reveal">
          <div className="note relative h-full px-6 pb-7 pt-8">
            <span aria-hidden="true" className="pin absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full" />
            <h3 className="border-b-2 border-dashed border-navy/20 pb-3 text-lg font-bold leading-tight">
              {group.category}
            </h3>
            <ul className="mt-4 space-y-2">
              {group.items.map((item) => (
                <li key={item} className="flex gap-2.5 font-medium">
                  <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  </section>
);

export default Skills;
