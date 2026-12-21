import { highlights, profile } from "@/data/portfolio";

const [first, last] = profile.name.split(" ");

const Hero = () => (
  <section>
    <div className="wrap grid items-center gap-x-16 gap-y-12 pb-16 pt-12 md:grid-cols-[1fr_auto] md:pb-24 md:pt-20">
      <div>
        <p className="rise text-sm font-medium tracking-[0.12em] text-clay">
          {profile.roles.join("  ·  ")}
        </p>
        <h1 className="rise mt-6 font-serif leading-[0.9] [animation-delay:80ms]">
          <span className="block text-[clamp(3.5rem,11vw,8rem)] font-black uppercase tracking-[-0.02em] text-ink">
            {first}
          </span>
          <span className="mt-2 block text-[clamp(2.25rem,6vw,4.25rem)] font-bold italic tracking-wide text-clay">
            {last}
          </span>
        </h1>
        <p className="rise mt-8 max-w-[36rem] text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">
          I build <strong className="font-semibold text-foreground">backend and full-stack systems</strong> and{" "}
          <strong className="font-semibold text-foreground">applications that use language models</strong>. Previously a
          software engineer at <strong className="font-semibold text-foreground">Walgreens</strong>, now pursuing a
          master's at <strong className="font-semibold text-foreground">Illinois Tech</strong>. Based in{" "}
          {profile.location}.
        </p>
        <ul className="rise mt-8 flex flex-wrap gap-2.5 [animation-delay:240ms]">
          {highlights.map((item) => (
            <li
              key={item.label}
              className="flex items-baseline gap-2 rounded-full border border-clay/25 bg-card px-4 py-2 text-sm"
            >
              <strong className="font-serif text-base font-black text-ink">{item.value}</strong>
              <span className="text-muted-foreground">{item.label}</span>
            </li>
          ))}
        </ul>
        <p className="rise mt-8 font-serif text-lg italic text-ink [animation-delay:320ms]">{profile.seeking}</p>
        <p className="rise mt-1 text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground [animation-delay:320ms]">
          {profile.relocation}
        </p>
        <div className="rise mt-6 flex flex-wrap items-center gap-3 [animation-delay:400ms]">
          <a href={`mailto:${profile.email}`} className="button button-solid">
            Email me
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="button button-outline">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="button button-outline">
            LinkedIn
          </a>
        </div>
      </div>
      <div className="rise relative m-3 max-md:order-first max-md:justify-self-start md:m-4 lg:m-5">
        {/* A two-tone backing card, parchment and navy, behind the portrait. */}
        <div
          aria-hidden="true"
          className="absolute -inset-3 flex overflow-hidden rounded-[2.25rem] md:-inset-4 lg:-inset-5"
        >
          <span className="flex-1 bg-parchment" />
          <span className="w-[3px] bg-coral" />
          <span className="flex-1 bg-navy" />
        </div>
        <img
          src="/images/profile-small.jpg"
          alt="Anten Manuuel"
          width={400}
          height={480}
          className="relative h-60 w-52 rounded-[1.75rem] object-cover object-[50%_35%] shadow-[0_24px_60px_hsl(var(--shadow)/0.3)] md:h-80 md:w-64 lg:h-[30rem] lg:w-[25rem]"
        />
      </div>
    </div>

    {/* A plain strip of what I work with, in place of a moving ticker. */}
    <div className="bg-navy text-white">
      <ul className="wrap flex flex-wrap justify-center gap-x-6 gap-y-2 py-4 text-xs font-semibold uppercase tracking-[0.16em] md:justify-between">
        {profile.strip.map((item) => (
          <li key={item} className="flex items-center gap-6 [&:first-child>span]:hidden">
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-coral" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Hero;
