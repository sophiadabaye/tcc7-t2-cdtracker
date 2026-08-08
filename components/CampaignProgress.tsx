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
    <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Campaign progress</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">{loading ? "..." : `${progress.toFixed(1)}%`}</h2>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-400">Goal</p>
          <p className="text-xl font-semibold text-white">{loading ? "..." : `${goal.toFixed(3)} ETH`}</p>
        </div>
      </div>

      <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-300">
        <span>{loading ? "..." : `${totalRaised.toFixed(3)} ETH raised`}</span>
        <span>{loading ? "..." : `${remaining.toFixed(3)} ETH to go`}</span>
      </div>
    </div>
  );
}
