interface SectionTitleProps {
  eyebrow: string;
  title: string;
  /** The last word or two, set in italic. */
  accent: string;
  intro?: string;
  light?: boolean;
}

const SectionTitle = ({ eyebrow, title, accent, intro, light }: SectionTitleProps) => (
  <div className="reveal">
    <p className={`eyebrow flex items-center gap-3 ${light ? "text-coral" : ""}`}>
      <span aria-hidden="true" className="h-px w-7 bg-current" />
      {eyebrow}
    </p>
    <h2 className="heading mt-3">
      {title} <em className={`accent ${light ? "text-coral" : ""}`}>{accent}</em>
    </h2>
    {intro && (
      <p className={`mt-5 max-w-2xl font-serif text-lg italic ${light ? "text-white/75" : "text-muted-foreground"}`}>
        {intro}
      </p>
    )}
  </div>
);

export default SectionTitle;
