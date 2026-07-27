type CampaignProgressProps = {
  totalRaised: number;
  goal: number;
};

export default function CampaignProgress({ totalRaised, goal }: CampaignProgressProps) {
  const progress = Math.min((totalRaised / goal) * 100, 100);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Campaign progress</p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-900">{progress.toFixed(0)}%</h2>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-500">Goal</p>
          <p className="text-xl font-semibold text-slate-900">{goal.toFixed(0)} ETH</p>
        </div>
      </div>

      <div className="mt-6 h-4 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-cyan-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
        <span>{totalRaised.toFixed(3)} ETH raised</span>
        <span>{(goal - totalRaised).toFixed(3)} ETH to go</span>
      </div>
    </div>
  );
}
