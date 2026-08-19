import SectionHeading from "@/components/ui/SectionHeading";

export default function LiveDemo() {
  return (
    <section id="demo" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Try It Yourself"
          title="Live Prototype — SchoolGrid"
          description="An interactive, click-through prototype of SchoolGrid's mobile app — a school timetable generator backed by a Google OR-Tools CP-SAT solver. Scroll and tap inside the frame below."
        />

        <div className="flex flex-col items-center gap-4">
          <div className="overflow-hidden rounded-3xl border border-border shadow-2xl">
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
          <a
            href="/demos/schoolgrid/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted transition-colors hover:text-accent"
          >
            Open full-screen in a new tab →
          </a>
        </div>
      </div>
    </section>
  );
}
