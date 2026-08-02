"use client";
 
import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { getDonationReadContract } from "@/lib/contract";

export default function CampaignProgress() {

  const [totalRaised, setTotalRaised] = useState(0);
  const [goal, setGoal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProgress() {
      try {
        const contract = getDonationReadContract();
 
        const [totalRaisedWei, goalWei] = await Promise.all([
          contract.getTotalRaised(),
          contract.campaignGoal(),
        ]);
 
        setTotalRaised(Number(ethers.formatEther(totalRaisedWei)));
        setGoal(Number(ethers.formatEther(goalWei)));
      } catch (err) {
        console.error("Failed to load campaign progress:", err);
      } finally {
        setLoading(false);
      }
    }
 
    loadProgress();
  }, []);
 
  const progress = goal > 0 ? Math.min((totalRaised / goal) * 100, 100) : 0;
  const remaining = Math.max(goal - totalRaised, 0);


  return (
    <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Campaign progress</p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-900">{loading ? "..." : `${progress.toFixed(1)}%`}</h2>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-500">Goal</p>
          <p className="text-xl font-semibold text-slate-900"> {loading ? "..." : `${goal.toFixed(3)} ETH`}</p>
        </div>
      </div>

      <div className="mt-6 h-4 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-cyan-500 transition-all duration-300"
           style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
        <span>{loading ? "..." : `${totalRaised.toFixed(3)} ETH raised`}</span>
        <span>{loading ? "..." : `${remaining.toFixed(3)} ETH to go`}</span>
      </div>
    </div>
  );
}
