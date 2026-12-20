import { profile } from "@/data/portfolio";

const Hero = () => (
  <section className="bg-navy text-white">
    <div className="wrap grid items-center gap-x-16 gap-y-10 py-12 md:grid-cols-[1fr_auto] md:py-20">
      <div>
        <h1 className="rise text-[clamp(2.6rem,5.6vw,5rem)] font-bold leading-none tracking-tight">
          {profile.name}
        </h1>
        <p className="rise mt-5 whitespace-nowrap text-[clamp(1.1rem,5.2vw,1.35rem)] font-semibold leading-tight text-coral [animation-delay:80ms] md:text-2xl lg:text-3xl">
          {profile.headline}
        </p>
        <div className="rise mt-6 space-y-1.5 text-lg font-semibold [animation-delay:160ms] lg:text-xl">
          {profile.focus.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <p className="rise mt-6 max-w-[36rem] text-lg leading-relaxed [animation-delay:240ms]">
          I have a computer science degree from Stony Brook University and I'm pursuing a master's in Information
          Technology and Management at Illinois Tech. I'm based in {profile.location}.
        </p>
        <p className="rise mt-6 inline-block whitespace-nowrap border-2 border-coral px-3 py-2 text-[clamp(0.8rem,3.7vw,1rem)] font-semibold [animation-delay:320ms]">
          {profile.seeking}
        </p>
        <div className="rise mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 [animation-delay:400ms]">
          <a href={`mailto:${profile.email}`} className="button bg-coral text-navy">
            Email me
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="light-link">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="light-link">
            LinkedIn
          </a>
        </div>
      </div>
      <img
        src="/images/profile-small.jpg"
        alt="Anten Manuuel"
        width={400}
        height={480}
        className="portrait h-60 w-52 object-cover object-[50%_35%] max-md:order-first md:h-80 md:w-64 lg:h-[30rem] lg:w-[25rem]"
      />
    </div>
  </section>
);

export default Hero;
