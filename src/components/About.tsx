import { clubs, photos } from "@/data/portfolio";

const About = () => (
  <section id="about" className="wrap py-16 md:py-24">
    <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[5fr_7fr]">
      <h2 className="heading reveal">About me</h2>
      <div className="reveal max-w-prose space-y-5 text-lg leading-relaxed">
        <p>
          I studied computer science at Stony Brook University in New York, then moved to the Chicago area to join the
          Pharmacy Technology team at Walgreens, where I had interned the summer before my last year. I worked on
          maintaining and modernizing the legacy systems behind critical pharmacy operations.
        </p>
        <p>
          I'm now pursuing a master's in Information Technology and Management at Illinois Tech. Outside of that I keep learning
          by building, mostly full-stack apps and tools that use language models. My interest in NLP goes back to the
          BERT Attention Visualizer, which helps researchers see what transformer models focus on.
        </p>
      </div>
    </div>

    <h3 className="reveal mt-16 text-2xl font-bold md:mt-20">My journey in pictures</h3>
    <div className="mt-6 grid grid-cols-2 gap-3 md:auto-rows-[17rem] md:grid-cols-4 md:gap-4">
      {photos.map((photo) => (
        <figure
          key={photo.src}
          className={`photo reveal relative overflow-hidden bg-navy max-md:aspect-[4/5] ${photo.className}`}
        >
          <img src={photo.src} alt={photo.alt} loading="lazy" className={`h-full w-full object-cover ${photo.focus}`} />
          <figcaption className="absolute bottom-0 left-0 bg-navy px-3 py-2 text-sm font-semibold text-white md:text-base">
            {photo.caption}
          </figcaption>
        </figure>
      ))}
    </div>

    <h3 className="reveal mt-16 text-2xl font-bold md:mt-20">Campus involvement</h3>
    <div className="mt-6 grid gap-10 border-t border-foreground pt-8 md:grid-cols-2 md:gap-16">
      {clubs.map((club) => (
        <div key={club.name} className="reveal">
          <h4 className="text-xl font-bold">{club.name}</h4>
          <p className="mt-2 max-w-prose leading-relaxed">{club.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default About;
