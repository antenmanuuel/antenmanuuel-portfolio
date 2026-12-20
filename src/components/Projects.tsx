import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";

const Projects = () => (
  <section id="projects" className="bg-primary text-white">
    <div className="wrap py-16 md:py-24">
      <h2 className="heading reveal">Projects</h2>
      {/* Two tiles, then three. On tablets the last tile fills its row. */}
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
        {projects.map((project) => (
          <div
            key={project.title}
            id={project.title.toLowerCase().replace(/\s+/g, "-")}
            className="reveal md:max-lg:last:col-span-2 lg:col-span-2 lg:[&:nth-child(-n+2)]:col-span-3"
          >
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="tile flex h-full flex-col bg-white p-6 text-foreground md:p-8"
            >
              <span className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-bold leading-tight">{project.title}</h3>
                <ArrowUpRight aria-hidden="true" className="tile-arrow h-7 w-7 shrink-0" />
              </span>
              <span className="mt-4 block leading-relaxed">{project.description}</span>
              <span className="mb-6 mt-4 block opacity-75">{project.stack.join(", ")}</span>
              <span className="mt-auto font-semibold underline underline-offset-4">View on GitHub</span>
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
