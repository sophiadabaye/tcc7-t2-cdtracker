import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-6 py-6 text-sm text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 ImpactLedger. Transparent giving for real impact.</p>
        <div className="flex gap-4">
          <Link href="/" className="transition hover:text-cyan-300">
            Home
          </Link>
          <Link href="/dashboard" className="transition hover:text-cyan-300">
            Campaign
          </Link>
        </div>
      </div>
    </footer>
  );
}
