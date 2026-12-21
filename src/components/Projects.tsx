import { ArrowUpRight } from "lucide-react";
import DemoVideo from "@/components/DemoVideo";
import { projects } from "@/data/portfolio";

const Projects = () => (
  <section id="projects" className="bg-primary text-white">
    <div className="wrap py-16 md:py-24">
      <h2 className="heading reveal">Projects</h2>
      {/* Every project fills a row, with any preview beside the text. Without one, the row is only as tall as its text. */}
      <div className="mt-10 grid gap-4 lg:gap-5">
        {projects.map((project) => (
          <div
            key={project.title}
            id={project.title.toLowerCase().replace(/\s+/g, "-")}
            className="reveal"
          >
            <div
              className={`tile relative grid gap-6 bg-white p-6 text-foreground md:gap-8 md:p-8 ${
                project.preview ? "md:grid-cols-2" : ""
              }`}
            >
              <div className="flex h-full flex-col">
                <span className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-bold leading-tight">{project.title}</h3>
                  <ArrowUpRight aria-hidden="true" className="tile-arrow h-7 w-7 shrink-0" />
                </span>
                <span className="mt-4 block max-w-3xl leading-relaxed">{project.description}</span>
                <span className="mb-6 mt-4 block opacity-75">{project.stack.join(", ")}</span>
                <div className="mt-auto">
                  {/* The link's ::after covers the tile, so the whole tile opens GitHub. */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="font-semibold underline underline-offset-4 after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-[3px] focus-visible:after:outline-white"
                  >
                    View on GitHub
                  </a>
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
                    className="aspect-video w-full self-center border border-border object-cover"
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
