import { skills } from "@/data/portfolio";

const Skills = () => (
  <section id="skills" className="bg-navy text-white">
    <div className="wrap py-16 md:py-24">
      <h2 className="heading reveal">Skills</h2>
      <dl className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group) => (
          <div key={group.category} className="reveal">
            <dt className="text-xl font-bold text-coral">{group.category}</dt>
            <dd className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="skill border border-white/40 px-3 py-1.5">
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Skills;
