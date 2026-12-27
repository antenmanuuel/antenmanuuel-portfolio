import SectionTitle from "@/components/SectionTitle";
import { clubs, photos } from "@/data/portfolio";

const About = () => (
  <section id="about" className="wrap py-20 md:py-28">
    <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[5fr_7fr]">
      <SectionTitle eyebrow="Who I am" title="A little about" accent="me" />
      <div className="reveal max-w-prose space-y-5 text-lg leading-relaxed text-muted-foreground lg:pt-8">
        <p className="text-foreground">
          I studied computer science at <strong className="font-semibold">Stony Brook University</strong> in New York,
          then moved to the Chicago area to join the Pharmacy Technology team at{" "}
          <strong className="font-semibold">Walgreens</strong>, where I had interned the summer before my last year. I
          worked on maintaining and modernizing the legacy systems behind critical pharmacy operations.
        </p>
        <p>
          I'm now pursuing a master's in Information Technology and Management at Illinois Tech. Outside of that I keep
          learning by building, mostly full-stack apps and tools that use language models. My interest in NLP goes back
          to the Transformer Attention Visualizer, which helps researchers see what transformer models focus on.
        </p>
      </div>
    </div>

    <h3 className="reveal mt-20 font-serif text-3xl font-bold md:mt-24">
      My journey in <em className="accent">pictures</em>
    </h3>
    <div className="mt-8 grid grid-cols-2 gap-3 md:auto-rows-[17rem] md:grid-cols-4 md:gap-4">
      {photos.map((photo) => (
        <figure
          key={photo.src}
          className={`photo reveal relative overflow-hidden rounded-2xl bg-navy max-md:aspect-[4/5] ${photo.className}`}
        >
          <img src={photo.src} alt={photo.alt} loading="lazy" className={`h-full w-full object-cover ${photo.focus}`} />
          <figcaption className="absolute bottom-3 left-3 rounded-full bg-background/95 px-3 py-1.5 text-xs font-semibold text-ink md:text-sm">
            {photo.caption}
          </figcaption>
        </figure>
      ))}
    </div>

    <h3 className="reveal mt-20 font-serif text-3xl font-bold md:mt-24">
      Campus <em className="accent">involvement</em>
    </h3>
    <div className="mt-8 grid gap-6 md:grid-cols-2">
      {clubs.map((club) => (
        <div key={club.name} className="reveal border-l-[3px] border-clay bg-card py-5 pl-6 pr-5">
          <h4 className="text-xl font-bold">{club.name}</h4>
          <p className="mt-2 max-w-prose leading-relaxed text-muted-foreground">{club.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default About;
