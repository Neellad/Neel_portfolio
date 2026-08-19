import SectionHeading from "@/components/ui/SectionHeading";

export default function LiveDemo() {
  return (
    <section id="demo" className="scroll-mt-24 pt-16">
      <SectionHeading title="Live prototype" index="04" />
      <div className="overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="flex items-center gap-2.5 border-b border-border px-3.5 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-border" />
            <span className="h-2 w-2 rounded-full bg-border" />
            <span className="h-2 w-2 rounded-full bg-border" />
          </div>
          <div className="flex-1 text-center font-mono text-[11px] text-muted">
            schoolgrid — live embed
          </div>
          <a
            href="/demos/schoolgrid/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] text-muted transition-colors hover:text-accent"
            aria-label="Open full-screen in a new tab"
          >
            &#8599;
          </a>
        </div>
        <div className="flex justify-center bg-background py-8">
          <iframe
            src="/demos/schoolgrid/index.html"
            title="SchoolGrid interactive prototype"
            width={460}
            height={980}
            scrolling="no"
            className="block max-w-full"
            style={{ border: "none" }}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
