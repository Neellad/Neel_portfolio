import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/resume";

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-24 pt-16">
      <div className="flex flex-col gap-7">
        <div className="flex flex-wrap items-start gap-5">
          <div className="relative h-16 w-16 flex-none overflow-hidden rounded-2xl border border-border bg-surface">
            <Image
              src="/images/neel-lad.jpg"
              alt={profile.name}
              fill
              priority
              className="object-cover"
            />
          </div>

          <div className="flex min-w-[280px] flex-1 basis-[340px] flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <h1 className="text-3xl font-semibold leading-tight tracking-tighter text-foreground">
                {profile.name}
              </h1>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-sm text-muted">{profile.title}</span>
                <span className="h-3 w-px bg-border" />
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-accent">
                  <span className="h-[5px] w-[5px] rounded-full bg-accent" />
                  Open to work
                </span>
              </div>
            </div>

            <p className="max-w-[620px] text-[14.5px] leading-relaxed text-muted text-pretty">
              {profile.summary}
            </p>

            <div className="mt-1 flex flex-wrap gap-2">
              <Link
                href="#contact"
                className="rounded-xl bg-foreground px-3.5 py-2 text-[13px] font-medium text-background transition-opacity hover:opacity-85"
              >
                Get in touch
              </Link>
              <Link
                href="#work"
                className="rounded-xl border border-border bg-surface px-3.5 py-2 text-[13px] font-medium text-foreground transition-colors hover:border-accent"
              >
                View work
              </Link>
              <a
                href={profile.resumeUrl}
                download
                className="rounded-xl border border-border bg-surface px-3.5 py-2 text-[13px] font-medium text-foreground transition-colors hover:border-accent"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {profile.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-border bg-surface px-4 py-3.5 transition-transform hover:scale-[1.01]"
            >
              <div className="font-mono text-[22px] font-medium tracking-tighter text-foreground">
                {item.value}
              </div>
              <div className="mt-0.5 text-xs text-muted">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
