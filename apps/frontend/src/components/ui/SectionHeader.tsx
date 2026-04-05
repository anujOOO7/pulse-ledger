export const SectionHeader = ({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) => (
  <div>
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral">{eyebrow}</p>
    <h2 className="mt-1.5 font-display text-2xl font-semibold text-ink-900 dark:text-white md:text-3xl">
      {title}
    </h2>
    <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-500 dark:text-white/60">
      {description}
    </p>
  </div>
);
