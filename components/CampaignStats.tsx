type CampaignStatsProps = {
  totalRaised: number;
  donorCount: number;
  paymentCount: number;
};

export default function CampaignStats({ totalRaised, donorCount, paymentCount }: CampaignStatsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-5 shadow-lg shadow-slate-950/20 backdrop-blur-xl">
        <p className="text-sm text-slate-400">Total raised</p>
        <p className="mt-2 text-3xl font-semibold text-white">{totalRaised.toFixed(3)} ETH</p>
      </div>
      <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-5 shadow-lg shadow-slate-950/20 backdrop-blur-xl">
        <p className="text-sm text-slate-400">Donors</p>
        <p className="mt-2 text-3xl font-semibold text-white">{donorCount}</p>
      </div>
      <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-5 shadow-lg shadow-slate-950/20 backdrop-blur-xl">
        <p className="text-sm text-slate-400">Donations</p>
        <p className="mt-2 text-3xl font-semibold text-white">{paymentCount}</p>
      </div>
    </div>
  );
}
