import SectionHeading from "@/components/ui/SectionHeading";
import { skillCategories } from "@/data/resume";

const chip =
  "font-mono text-[11.5px] text-muted bg-surface-hover rounded-md px-2 py-1";

const colSpan = [
  "md:col-span-4",
  "md:col-span-8",
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-12",
];
const dot = [
  <span key="a" className="h-[5px] w-[5px] rounded-full bg-accent" />,
  null,
  <span key="c" className="h-[5px] w-[5px] rounded-full bg-accent-2" />,
  null,
  null,
];

export default function Skills() {
  return (
    <section id="stack" className="scroll-mt-24 pt-16">
      <SectionHeading title="Technical arsenal" index="01" />
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12">
        {skillCategories.map((category, i) => (
          <div
            key={category.title}
            className={`flex flex-col gap-3.5 rounded-2xl border border-border bg-surface p-[18px] transition-all duration-150 hover:border-accent/40 ${colSpan[i % colSpan.length]}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[13.5px] font-medium text-foreground">
                {category.title}
              </span>
              {dot[i % dot.length]}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {category.skills.map((skill) => (
                <span key={skill} className={chip}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
