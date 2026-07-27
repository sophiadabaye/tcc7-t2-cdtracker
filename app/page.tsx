import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-72px)] bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-300">
                Charity Donation Tracker
              </p>
              <h1 className="text-5xl font-bold leading-tight sm:text-6xl">
                Build a community-powered donation experience in Web3.
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-slate-300">
                Connect your wallet, donate ETH to a charity, and store proof securely on-chain with a transparent dApp flow.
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
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-2xl backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
                Ready to launch
              </p>
              <h2 className="mt-6 text-3xl font-semibold text-white">
                Simple wallet connect, donation flow, and on-chain proof.
              </h2>
              <ul className="mt-8 space-y-4 text-slate-200">
                <li>✓ Connect MetaMask with one click</li>
                <li>✓ Send ETH directly to a charity address</li>
                <li>✓ Persist payments in your backend</li>
                <li>✓ Store proof of donation using your contract</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
