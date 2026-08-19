import { profile } from "@/data/resume";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto w-full max-w-5xl px-5">
      <div className="flex flex-wrap justify-between gap-4 border-t border-border pb-10 pt-4 font-mono text-[11px] text-muted">
        <span>
          &copy; {year} {profile.name}
        </span>
        <span>Built with Next.js &amp; Tailwind</span>
      </div>
    </footer>
  );
}
