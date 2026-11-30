export default function SectionHeading({ title }: { title: string }) {
  return (
    <h2 className="mb-6 border-b border-border pb-4 text-3xl font-semibold tracking-tight">
      {title}
    </h2>
  );
}
