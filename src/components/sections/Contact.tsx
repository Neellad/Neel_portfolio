import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/resume";

const links = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    label: "LinkedIn",
    value: profile.linkedinHandle,
    href: profile.linkedin,
  },
  {
    label: "GitHub",
    value: profile.githubHandle,
    href: profile.github,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's build something great"
          description="Open to new opportunities, collaborations, and interesting problems. Reach out through any channel below."
        />

        <div className="mx-auto grid gap-4 sm:grid-cols-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group rounded-2xl border border-border bg-surface p-6 text-left transition-colors hover:border-accent hover:bg-surface-hover"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-muted">
                {link.label}
              </p>
              <p className="mt-2 truncate text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                {link.value}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
