import Link from "next/link";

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

        <div className="hidden items-center gap-4 text-sm text-slate-300 md:flex">
          <Link href="/about" aria-label="About">
            <button className="rounded-md bg-cyan-600 px-3 py-1 text-sm font-medium text-white hover:bg-cyan-500 transition">
              About
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}