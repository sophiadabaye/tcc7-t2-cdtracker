import Link from "next/link";

const links = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Campaigns", href: "#campaigns" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3 text-white">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500/20 text-lg font-semibold text-cyan-300 ring-1 ring-cyan-400/30">
            IL
          </div>
          <div>
            <p className="text-lg font-semibold tracking-tight">ImpactLedger</p>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Transparent Giving
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className="transition hover:text-cyan-300">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}