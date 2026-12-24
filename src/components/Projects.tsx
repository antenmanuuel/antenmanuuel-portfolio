import { ArrowUpRight } from "lucide-react";
import DemoVideo from "@/components/DemoVideo";
import SectionTitle from "@/components/SectionTitle";
import { projects } from "@/data/portfolio";

const Projects = () => (
  <section id="projects" className="bg-navy text-white">
    <div className="wrap py-20 md:py-28">
      <SectionTitle eyebrow="Work" title="Things I've" accent="built" light />
      {/* Every project fills a row, with any preview beside the text. Without one, the row is only as tall as its text. */}
      <div className="mt-12 grid gap-5 lg:gap-6">
        {projects.map((project, index) => (
          <div key={project.title} id={project.title.toLowerCase().replace(/\s+/g, "-")} className="reveal">
            <div
              className={`tile card relative grid gap-6 p-6 text-foreground md:gap-10 md:p-10 ${
                project.preview ? "md:grid-cols-2" : ""
              }`}
            >
              <div className="flex h-full flex-col">
                <span aria-hidden="true" className="font-serif text-5xl font-black leading-none text-clay/25">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-3 flex items-start justify-between gap-4">
                  <h3 className="font-serif text-3xl font-bold leading-tight">{project.title}</h3>
                  <ArrowUpRight aria-hidden="true" className="tile-arrow h-7 w-7 shrink-0 text-clay" />
                </span>
                <span className="mt-4 block max-w-3xl leading-relaxed text-muted-foreground">{project.description}</span>
                <ul className="mb-7 mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3">
                  {/* The link's ::after covers the tile, so the whole tile opens GitHub. */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="text-xs font-bold uppercase tracking-[0.14em] text-clay underline underline-offset-4 after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-[3px] focus-visible:after:outline-white"
                  >
                    View on GitHub
                  </a>
                  {/* Raised above the tile-wide GitHub link so it gets its own clicks. */}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit the ${project.title} live site`}
                      className="relative z-10 text-xs font-bold uppercase tracking-[0.14em] text-clay underline underline-offset-4"
                    >
                      Visit live site
                    </a>
                  )}
                </div>
              </div>
              {project.preview &&
                (project.demo ? (
                  <DemoVideo title={project.title} video={project.demo} preview={project.preview} />
                ) : (
                  <img
                    src={project.preview}
                    alt={`${project.title} screenshot`}
                    width={1280}
                    height={720}
                    loading="lazy"
                    className="aspect-video w-full self-center rounded-2xl border border-border object-cover"
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
