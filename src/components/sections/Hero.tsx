import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/resume";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-6 pt-20 pb-24 sm:pt-28 sm:pb-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[480px] bg-[radial-gradient(ellipse_at_top,_var(--accent)_0%,_transparent_60%)] opacity-[0.08]"
      />

      <div className="mx-auto max-w-4xl text-center">
        <Image
          src="/images/neel-lad.jpg"
          alt={profile.name}
          width={144}
          height={144}
          priority
          className="mx-auto h-36 w-36 rounded-full border-2 border-accent/40 object-cover shadow-lg"
        />

        <p className="mt-6 font-mono text-sm uppercase tracking-[0.25em] text-accent">
          {profile.title}
        </p>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          {profile.name}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {profile.summary}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#projects"
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-background transition-transform hover:scale-105"
          >
            View My Work
          </Link>
          <Link
            href="#contact"
            className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Get In Touch
          </Link>
          <a
            href={profile.resumeUrl}
            download
            className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Download Resume
          </a>
        </div>

        <dl className="mx-auto mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {profile.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-border bg-surface px-4 py-6"
            >
              <dd className="text-2xl font-bold text-accent sm:text-3xl">
                {item.value}
              </dd>
              <dt className="mt-1 text-xs text-muted">{item.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
