import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-72px)] bg-slate-950 text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-20 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-300">
              Donation tracker
            </p>
            <h1 className="text-5xl font-bold leading-tight sm:text-6xl">
              Track verified donations through the DonationTracker contract.
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              Connect MetaMask, submit a donation to the deployed contract, and review campaign progress with verified on-chain records.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/dashboard"
                className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Open dashboard
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
            <h2 className="text-2xl font-semibold text-white">What changed</h2>
            <ul className="mt-6 space-y-4 text-slate-200">
              <li>✓ MetaMask connection and permission prompt remain standard</li>
              <li>✓ Donations are submitted through the deployed tracker contract</li>
              <li>✓ Payment records are only accepted after on-chain verification</li>
            </ul>
          </div>
        </div>
      </main>
    </>
  );
}
