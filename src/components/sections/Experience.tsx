import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/data/resume";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 pt-16">
      <SectionHeading title="Experience" index="02" />
      <div className="relative flex flex-col gap-6 pl-[22px]">
        <div className="absolute bottom-1.5 left-[3.5px] top-1.5 w-px bg-border" />
        {experience.map((item, i) => (
          <div key={item.company} className="relative">
            <span
              className={`absolute -left-[22px] top-1.5 h-2 w-2 rounded-full ring-[3px] ring-background ${
                i === 0 ? "bg-accent" : "bg-border"
              }`}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div className="text-[14.5px] font-medium tracking-tight text-foreground">
                {item.role} <span className="font-normal text-muted">·</span>{" "}
                <span className="font-normal text-muted">{item.company}</span>
              </div>
              <div className="font-mono text-[11.5px] text-muted">{item.period}</div>
            </div>
            <ul className="mt-[7px] flex max-w-[700px] flex-col gap-1.5">
              {item.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-2.5 text-[13px] leading-relaxed text-muted text-pretty"
                >
                  <span className="mt-[7px] h-1 w-1 flex-none rounded-full bg-muted" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
