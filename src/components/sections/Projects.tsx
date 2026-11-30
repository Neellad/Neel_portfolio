import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/resume";

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
      <p className="flex-1 leading-relaxed text-muted">{project.description}</p>
      <ul aria-label="Technologies" className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-accent">
        {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
      </ul>
      {project.title.startsWith("SchoolGrid") && (
        <a href="#demo" className="action action-primary mt-1 self-start">Try the prototype</a>
      )}
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="scroll-mt-24 pt-20">
      <SectionHeading title="Selected work" />
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>
    </section>
  );
}
