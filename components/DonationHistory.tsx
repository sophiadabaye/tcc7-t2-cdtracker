"use client";

type DonationRecord = {
  donor: string;
  amount: number;
  timestamp: number;
};

type DonationHistoryProps = {
  donations?: DonationRecord[];
  loading?: boolean;
  error?: string;
};

export default function DonationHistory({
  donations = [],
  loading = false,
  error = "",
}: DonationHistoryProps) {
  if (loading) {
    return (
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 text-sm text-slate-300 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
        Loading donation history...
      </div>
    );
  }

  if (error) {
    return <p className="text-red-400">{error}</p>;
  }

  if (!donations.length) {
    return (
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 text-sm text-slate-300 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
        Be the first donor to support this campaign.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
      <div className="border-b border-white/10 p-6">
        <h2 className="text-lg font-semibold text-white">Donation history</h2>
      </div>
      <div className="overflow-x-auto p-4">
        <table className="min-w-full text-left text-sm text-slate-300">
          <thead>
            <tr className="border-b border-white/10 text-slate-400">
              <th className="py-2 pr-3">Amount (ETH)</th>
              <th className="py-2 pr-3">Donor</th>
              <th className="py-2 pr-3">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((donation, index) => (
              <tr key={`${donation.donor}-${index}`} className="border-b border-white/10 last:border-b-0">
                <td className="py-3 pr-3 font-medium text-white">{donation.amount.toFixed(4)}</td>
                <td className="py-3 pr-3 break-all">{donation.donor}</td>
                <td className="py-3 text-slate-400">{new Date(donation.timestamp * 1000).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
