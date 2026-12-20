import { lookingFor, profile } from "@/data/portfolio";

const Contact = () => (
  <section id="contact" className="bg-coral text-navy">
    <div className="wrap py-16 md:py-24">
      <h2 className="heading">Let's connect</h2>
      <dl className="mt-8 grid gap-6 md:grid-cols-3 md:gap-12">
        {lookingFor.map((item) => (
          <div key={item.label}>
            <dt className="font-bold">{item.label}</dt>
            <dd className="mt-1 text-lg">{item.value}</dd>
          </div>
        ))}
      </dl>
      <a
        href={`mailto:${profile.email}`}
        className="mt-10 inline-block text-[clamp(1.25rem,4.5vw,3.25rem)] font-bold tracking-tight underline decoration-2 underline-offset-8 hover:decoration-4"
      >
        {profile.email}
      </a>
      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 font-semibold">
        <a href={profile.phoneHref} className="py-2 underline underline-offset-4">
          {profile.phone}
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="py-2 underline underline-offset-4">
          LinkedIn
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="py-2 underline underline-offset-4">
          GitHub
        </a>
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="py-2 underline underline-offset-4">
          Resume (PDF)
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
