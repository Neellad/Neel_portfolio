import { profile } from "@/data/resume";

const links = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 pt-16">
      <div className="flex flex-wrap items-end justify-between gap-7 border-t border-border pb-10 pt-7">
        <div className="flex max-w-[380px] flex-col gap-2">
          <div className="text-lg font-semibold tracking-tight text-foreground">
            Let&apos;s build something stable.
          </div>
          <p className="text-[13px] leading-relaxed text-muted">
            Open to new opportunities, collaborations, and interesting problems.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="rounded-xl border border-border bg-surface px-3.5 py-2 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
