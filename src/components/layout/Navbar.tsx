"use client";

import Link from "next/link";
import { useState } from "react";
import { navLinks, profile } from "@/data/resume";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-border bg-background/80 px-2 py-1.5 shadow-lg backdrop-blur-md">
          <Link
            href="#home"
            onClick={() => setOpen(false)}
            className="mr-1 flex items-center gap-[7px] border-r border-border pl-2 pr-3 text-[13px] font-medium tracking-tight text-foreground"
          >
            <span className="h-1.5 w-1.5 flex-none rounded-full bg-accent ring-[3px] ring-accent/15" />
            <span className="whitespace-nowrap">{profile.name}</span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-[11px] py-1.5 text-[13px] text-muted transition-colors hover:bg-surface hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={profile.resumeUrl}
              download
              className="rounded-full px-[11px] py-1.5 text-[13px] text-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              Resume
            </a>
          </div>

          <Link
            href="#contact"
            className="ml-1 hidden rounded-full bg-foreground px-[13px] py-1.5 text-[13px] font-medium text-background transition-opacity hover:opacity-85 sm:inline-block"
          >
            Contact
          </Link>

          <ThemeToggle />

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 flex-none flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className={`block h-px w-4 bg-foreground transition-transform ${
                open ? "translate-y-[3px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-4 bg-foreground transition-transform ${
                open ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-x-4 top-[76px] z-40 rounded-2xl border border-border bg-background/95 p-3 shadow-lg backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={profile.resumeUrl}
                download
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
              >
                Download Resume (PDF)
              </a>
            </li>
            <li>
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-1 block rounded-xl bg-foreground px-3 py-2.5 text-center text-sm font-medium text-background"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      )}
    </>
  );
}
