import AnimatedBackground from "@/components/AnimatedBackground";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative isolate min-h-[calc(100vh-72px)] bg-transparent text-white">
        <AnimatedBackground />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 px-6 py-20 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-300">
              ImpactLedger
            </p>
            <h1 className="text-5xl font-bold leading-tight sm:text-6xl">
              Give where it matters most.
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              Support causes you believe in with donations that are easy to follow, transparent, and publicly verifiable.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/dashboard"
                className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Donate Now
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">Why donors choose ImpactLedger</h2>
            <ul className="mt-6 space-y-4 text-slate-200">
              <li>✓ Every donation is transparent and publicly verifiable.</li>
              <li>✓ You can follow campaign progress in real time.</li>
              <li>✓ Your support helps fund meaningful impact.</li>
            </ul>
          </div>
        </div>
      </main>
    </>
  );
}
