import Link from 'next/link';

const tech = ['Next.js', 'Solidity Smart Contracts', 'MetaMask Wallet', 'Ethers.js', 'Ethereum'];

export default function AboutPage() {
  return (
    <main className="min-h-screen py-16 px-6 bg-slate-900 text-slate-100">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight">ABOUT IMPACTLEDGER</h1>
          <p className="mt-3 text-slate-300">Building Trust Through Transparent Giving</p>
        </header>

        <section className="mb-8 rounded-lg bg-slate-800/60 p-6 shadow ring-1 ring-white/5">
          <h2 className="text-2xl font-semibold mb-3">About Donation Tracker</h2>
          <p className="text-slate-300 leading-relaxed">
            ImpactLedger is a blockchain-powered donation platform that makes charitable giving
            transparent, secure, and publicly verifiable. Every donation is permanently recorded on
            the blockchain, allowing donors to verify contributions, track campaign progress, and
            support meaningful causes with confidence.
          </p>
        </section>

        <hr className="my-6 border-slate-700" />

        <section className="mb-8 rounded-lg bg-slate-800/60 p-6 shadow ring-1 ring-white/5">
          <h3 className="text-2xl font-semibold mb-3">Our Mission</h3>
          <p className="text-slate-300 leading-relaxed">
            We believe transparency is the foundation of meaningful giving. Our mission is to
            empower donors and organizations with a platform where every donation is visible,
            verifiable, and accountable. By combining blockchain technology with an intuitive user
            experience, ImpactLedger helps build trust in charitable fundraising.
          </p>
        </section>

        <hr className="my-6 border-slate-700" />

        <section className="mb-8 rounded-lg bg-slate-800/60 p-6 shadow ring-1 ring-white/5">
          <h3 className="text-2xl font-semibold mb-3">How It Works</h3>
          <ul className="list-inside list-disc space-y-2 text-slate-300">
            <li>Connect your wallet securely.</li>
            <li>Choose the campaign you want to support.</li>
            <li>Confirm your donation through MetaMask.</li>
            <li>Every transaction is permanently recorded on the blockchain.</li>
            <li>Track campaign progress and donation activity in real time.</li>
          </ul>
        </section>

        <hr className="my-6 border-slate-700" />

        <section className="mb-8 rounded-lg bg-slate-800/60 p-6 shadow ring-1 ring-white/5">
          <h3 className="text-2xl font-semibold mb-3">Built with Web3</h3>
          <div className="flex flex-wrap gap-2">
            {tech.map((t) => (
              <span key={t} className="rounded-md bg-slate-700/60 px-3 py-1 text-sm font-medium">
                {t}
              </span>
            ))}
          </div>
        </section>

        <hr className="my-6 border-slate-700" />

        <section className="mb-8 rounded-lg bg-slate-800/60 p-6 shadow ring-1 ring-white/5">
          <h3 className="text-2xl font-semibold mb-3">Why Blockchain?</h3>
          <p className="text-slate-300 leading-relaxed">
            Traditional fundraising platforms rely on centralized systems where donors have limited
            visibility into how donations are managed. ImpactLedger uses blockchain technology to
            create an immutable and publicly verifiable record of every donation, increasing
            transparency, accountability, and trust between organizations and supporters.
          </p>
        </section>

        <hr className="my-6 border-slate-700" />

        <section className="mb-8 rounded-lg bg-slate-800/60 p-6 shadow ring-1 ring-white/5">
          <h3 className="text-2xl font-semibold mb-3">Looking Ahead</h3>
          <ul className="list-inside list-disc space-y-2 text-slate-300">
            <li>Multiple Campaign Support</li>
            <li>Verified Organizations</li>
            <li>Donation History</li>
            <li>Campaign Analytics</li>
            <li>Digital Donation Receipts</li>
            <li>Impact Reporting</li>
          </ul>
        </section>

        <hr className="my-6 border-slate-700" />

        <section className="mb-12 text-center">
          <p className="mb-4 text-slate-300">Every Donation Deserves Transparency</p>
          <Link href="/">
            <button className="mx-auto rounded-md bg-cyan-600 px-6 py-3 text-sm font-semibold text-white hover:bg-cyan-500 transition">
              Donate Now
            </button>
          </Link>
        </section>
      </div>
    </main>
  );
}
