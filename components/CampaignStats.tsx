type CampaignStatsProps = {
  totalRaised: number;
  donorCount: number;
  paymentCount: number;
};

export default function CampaignStats({ totalRaised, donorCount, paymentCount }: CampaignStatsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm">
        <p className="text-sm text-slate-500">Total raised</p>
        <p className="mt-2 text-3xl font-semibold text-slate-900">{totalRaised.toFixed(3)} ETH</p>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm">
        <p className="text-sm text-slate-500">Donors</p>
        <p className="mt-2 text-3xl font-semibold text-slate-900">{donorCount}</p>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm">
        <p className="text-sm text-slate-500">Donations</p>
        <p className="mt-2 text-3xl font-semibold text-slate-900">{paymentCount}</p>
      </div>
    </div>
  );
}
