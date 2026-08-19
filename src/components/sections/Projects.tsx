import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/resume";

const tag =
  "font-mono text-[11px] text-muted border border-border rounded-md px-[7px] py-[3px]";

export default function Projects() {
  return (
    <section id="work" className="scroll-mt-24 pt-16">
      <SectionHeading title="Selected work" index="03" />
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const isLive = project.title.startsWith("SchoolGrid");
          return (
            <div
              key={project.title}
              className="flex min-h-[176px] flex-col gap-2.5 rounded-2xl border border-border bg-surface p-[18px] transition-all duration-150 hover:scale-[1.01] hover:border-accent/40"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium tracking-tight text-foreground">
                  {project.title}
                </span>
                {isLive && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-accent">
                    <span className="h-[5px] w-[5px] rounded-full bg-accent" />
                    LIVE
                  </span>
                )}
              </div>
              <p className="flex-1 text-[12.5px] leading-relaxed text-muted text-pretty">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {project.tags.map((t) => (
                  <span key={t} className={tag}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
