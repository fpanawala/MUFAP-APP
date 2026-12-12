import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

const LINKS = [
  { to: "/", label: "Screener" },
  { to: "/guide", label: "Guide" },
  { to: "/about", label: "About" },
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
  { to: "/contact", label: "Contact" },
] as const;

export function InfoPage({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-4 py-4">
          <Link to="/" className="font-display text-2xl text-fg">
            PakFund
          </Link>
          <Link to="/" className="text-sm font-medium text-accent">
            Back to screener
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl px-4 py-6">
        <p className="text-xs font-medium tracking-wide text-accent">{kicker}</p>
        <h1 className="mt-2 font-display text-4xl text-fg">{title}</h1>
        <div className="mt-6 flex flex-col gap-5 text-sm leading-relaxed text-muted">{children}</div>
      </main>
      <footer className="mx-auto w-full max-w-3xl px-4 pb-10">
        <nav className="flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4 text-sm" aria-label="Site">
          {LINKS.map((item) => (
            <Link key={item.to} to={item.to} className="text-accent">
              {item.label}
            </Link>
          ))}
        </nav>
      </footer>
    </div>
  );
}

export function InfoSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="font-display text-2xl text-fg">{title}</h2>
      {children}
    </section>
  );
}
