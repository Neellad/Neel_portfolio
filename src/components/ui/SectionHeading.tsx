export default function SectionHeading({
  title,
  index,
}: {
  title: string;
  index: string;
}) {
  return (
    <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-border pb-3.5">
      <h2 className="text-base font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
        {index}
      </span>
    </div>
  );
}
