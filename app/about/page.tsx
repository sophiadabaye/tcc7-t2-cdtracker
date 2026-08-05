import Link from 'next/link';

const features = [
  {
    title: 'Secure Wallet Connection',
    icon: (
      <svg className="h-6 w-6 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3-4 3-4 6h8c0-3-4-3-4-6z" />
      </svg>
    ),
  },
  {
    title: 'On-Chain Donation Tracking',
    icon: (
      <svg className="h-6 w-6 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7h18M3 12h18M3 17h18" />
      </svg>
    ),
  },
  {
    title: 'Real-Time Campaign Progress',
    icon: (
      <svg className="h-6 w-6 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3v18h18" />
      </svg>
    ),
  },
  {
    title: 'Transparent Donation History',
    icon: (
      <svg className="h-6 w-6 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    title: 'Campaign Goal Tracking',
    icon: (
      <svg className="h-6 w-6 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2l3 7h7l-5.5 4 2 7L12 17l-6.5 3 2-7L2 9h7z" />
      </svg>
    ),
  },
  {
    title: 'Secure Admin Withdrawal',
    icon: (
      <svg className="h-6 w-6 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11V3m0 0L8 7m4-4 4 4" />
      </svg>
    ),
  },
];

const tech = ['Next.js', 'Solidity', 'Ethereum (Sepolia)', 'Ethers.js'];

export default function AboutPage() {
  return (
    <main className="min-h-screen py-20 px-6 bg-slate-900 text-slate-100">
      <div className="mx-auto max-w-4xl">
        <section className="mb-10 rounded-lg bg-slate-800/60 p-8 shadow ring-1 ring-white/5">
          <h1 className="text-3xl font-semibold mb-3">About Donation Tracker</h1>
          <p className="text-slate-300">
            Donation Tracker is a decentralized application that brings transparency and
            accountability to charitable fundraising. Every donation is securely recorded on the
            Ethereum blockchain, allowing donors to verify their contributions and track campaign
            progress in real time.
          </p>
        </section>

        <section className="mb-10 rounded-lg bg-slate-800/60 p-8 shadow ring-1 ring-white/5">
          <h2 className="text-2xl font-semibold mb-3">Why Donation Tracker?</h2>
          <p className="text-slate-300">
            Traditional fundraising platforms often provide limited visibility into how donations
            are tracked. Donation Tracker solves this by creating a transparent, immutable, and
            publicly verifiable record of every contribution.
          </p>
        </section>

        <section className="mb-10">
          <h3 className="text-2xl font-semibold mb-6">Key Features</h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((f) => (
              <div
                key={f.title}
                className="flex items-start gap-4 rounded-lg bg-slate-800/50 p-4 shadow-sm ring-1 ring-white/5"
              >
                <div className="shrink-0">{f.icon}</div>
                <div>
                  <p className="font-medium">{f.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10 rounded-lg bg-slate-800/60 p-6 shadow ring-1 ring-white/5">
          <h4 className="text-xl font-semibold mb-4">Technology Stack</h4>
          <div className="flex flex-wrap gap-2">
            {tech.map((t) => (
              <span
                key={t}
                className="rounded-md bg-slate-700/60 px-3 py-1 text-sm font-medium text-slate-100"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        <div className="text-center">
          <Link href="/">
            <button className="mx-auto rounded-md bg-cyan-600 px-6 py-3 text-sm font-semibold text-white hover:bg-cyan-500 transition">
              Start Donating
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}
