import SectionHeading from "@/components/ui/SectionHeading";

const demoUrl = "/demos/schoolgrid/index.html";

export default function LiveDemo() {
  return (
    <section id="demo" className="scroll-mt-24 pt-20">
      <SectionHeading title="Try SchoolGrid" />
      <div className="rounded-3xl border border-border bg-surface p-6 sm:p-9">
        <div className="max-w-2xl">
          <p className="font-medium text-accent">Interactive prototype · Sample data</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">Build a school timetable</h3>
          <p className="mt-3 leading-relaxed text-muted">
            See how a school administrator can generate a timetable, move a lesson, and check for scheduling conflicts.
          </p>
          <ol className="mt-5 list-decimal space-y-2 pl-5 leading-relaxed text-muted">
            <li>Select the timetable coverage card on Home, then choose Generate timetable.</li>
            <li>Press and hold a lesson. Green slots are available and red slots show a conflict.</li>
            <li>Open Proxy Cover to explore substitute teacher availability.</li>
          </ol>
          <p className="mt-5 text-sm text-muted">This prototype simulates scheduling and PDF export in your browser.</p>
          <a className="action action-primary mt-6" href={demoUrl} target="_blank" rel="noopener noreferrer">
            Open demo in a new tab
          </a>
        </div>
      </div>
    </section>
  );
}
