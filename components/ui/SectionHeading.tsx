interface SectionHeadingProps {
  title: string;
  subtitle: string;
  id: string;
}

export function SectionHeading({ title, subtitle, id }: SectionHeadingProps) {
  return (
    <div id={id} className="mb-10 scroll-mt-28">
      <p className="text-sm uppercase tracking-[0.28em] text-[#7C3AED]">{title}</p>
      <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">{subtitle}</h2>
    </div>
  );
}
