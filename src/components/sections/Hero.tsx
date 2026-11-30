import Image from "next/image";
import { profile } from "@/data/resume";

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-24">
      <div className="hero-panel">
        <div className="min-w-0">
          <p className="mb-4 font-medium text-accent">{profile.location}</p>
          <h1 className="text-5xl font-semibold tracking-[-0.07em] sm:text-7xl">{profile.name}</h1>
          <p className="mt-3 text-xl font-medium sm:text-2xl">{profile.title}</p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            {profile.summary}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className="action action-primary" href="#work">View selected work</a>
            <a className="action" href={profile.resumeUrl} download>Download Resume (PDF)</a>
          </div>
        </div>
        <Image src="/images/neel-lad.jpg" alt="Portrait of Neel Lad" width={192} height={192}
          priority className="order-first size-22 rounded-3xl object-cover sm:order-none sm:size-40 lg:size-48" />
      </div>
      <dl className="metric-grid">
        {profile.highlights.map(({label, value}) => (
          <div key={label}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="order-first text-3xl font-semibold tracking-tight text-accent">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
