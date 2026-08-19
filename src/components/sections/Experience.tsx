import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/data/resume";

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Career Path"
          title="Experience"
          description="A track record of shipping production apps and AI-driven products across fast-paced teams."
        />

        <ol className="relative border-l border-border pl-8">
          {experience.map((item) => (
            <li key={item.company} className="mb-12 last:mb-0">
              <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background" />

              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-semibold text-foreground">
                  {item.role} · <span className="text-accent">{item.company}</span>
                </h3>
                <span className="font-mono text-xs text-muted">{item.period}</span>
              </div>

              <ul className="mt-3 space-y-2">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-muted" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
