"use client";
 
import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { getDonationReadContract } from "@/lib/contract";



export default function CampaignStats() {

  const [totalRaised, setTotalRaised] = useState(0);
  const [donorCount, setDonorCount] = useState(0);
  const [donationCount, setDonationCount] = useState(0);
  const [loading, setLoading] = useState(true);

    useEffect(() => {
    async function loadStats() {
      try {
        const contract = getDonationReadContract();
 
        const [totalRaisedWei, count, history] = await Promise.all([
          contract.getTotalRaised(),
          contract.getDonationCount(),
          contract.getDonationHistory(),
        ]);
 
        setTotalRaised(Number(ethers.formatEther(totalRaisedWei)));
        setDonationCount(Number(count));
 
        // Derive unique donor count from donation history
        const uniqueDonors = new Set(
          history.map((d: any) => d.donor.toLowerCase())
        );
        setDonorCount(uniqueDonors.size);
      } catch (err) {
        console.error("Failed to load campaign stats:", err);
      } finally {
        setLoading(false);
      }
    }
 
    loadStats();
  }, []);



  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="rounded-3xl bg-white/90 border border-slate-200  p-5 shadow-sm">
        <p className="text-sm text-slate-500">Total raised ETH</p>
        <p className="mt-2 text-3xl font-semibold text-slate-900"> {loading ? "..." : `${totalRaised.toFixed(3)} ETH`}</p>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm">
        <p className="text-sm text-slate-500">Donors</p>
        <p className="mt-2 text-3xl font-semibold text-slate-900"> {loading ? "..." : donorCount}</p>
      </div>
      <div className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm">
        <p className="text-sm text-slate-500">Donations</p>
        <p className="mt-2 text-3xl font-semibold text-slate-900">{loading ? "..." : donationCount}</p>
      </div>
    </div>
  );
}
