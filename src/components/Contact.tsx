import { useState } from "react";
import { Check, Copy } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import { lookingFor, profile } from "@/data/portfolio";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="contact" className="bg-parchment">
      <div className="wrap grid gap-x-20 gap-y-12 py-20 md:py-28 lg:grid-cols-[7fr_5fr]">
        <div>
          <SectionTitle eyebrow="Get in touch" title="Let's" accent="connect" />
          <p className="eyebrow mt-12 text-[11px]">Email</p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-2 inline-block break-all font-serif text-[clamp(1.5rem,4vw,2.75rem)] font-black leading-tight underline decoration-clay/40 decoration-2 underline-offset-8 hover:decoration-clay"
          >
            {profile.email}
          </a>
          <div className="mt-5">
            <button type="button" onClick={copy} className="button button-outline px-5 py-2.5">
              {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 font-semibold">
            <a href={profile.phoneHref} className="py-2 underline decoration-clay/40 underline-offset-4 hover:decoration-clay">
              {profile.phone}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="py-2 underline decoration-clay/40 underline-offset-4 hover:decoration-clay">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="py-2 underline decoration-clay/40 underline-offset-4 hover:decoration-clay">
              GitHub
            </a>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="py-2 underline decoration-clay/40 underline-offset-4 hover:decoration-clay">
              Resume (PDF)
            </a>
          </div>
        </div>
        <div className="reveal card self-end border-l-4 border-l-clay p-7 md:p-9">
          <p className="font-serif text-xl font-bold italic">What I'm looking for</p>
          <dl>
            {lookingFor.map((item) => (
              <div key={item.label} className="mt-5">
                <dt className="eyebrow text-[11px]">{item.label}</dt>
                <dd className="mt-1 text-lg leading-snug">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default Contact;
