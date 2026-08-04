"use client";

import { useEffect, useMemo, useState } from "react";
import { ethers } from "ethers";
import WalletConnect from "@/components/WalletConnect";
import DonationForm from "@/components/DonationForm";
import DonationHistory from "@/components/DonationHistory";
import CampaignProgress from "@/components/CampaignProgress";
import CampaignStats from "@/components/CampaignStats";
import { getDonationTrackerContract } from "@/lib/contract";

type PaymentRecord = {
  id: string;
  amount: number;
  reference: string;
  hashProof: string | null;
  createdAt: string;
};

type CampaignShellProps = {
  showHistory?: boolean;
};

export default function CampaignShell({ showHistory = true }: CampaignShellProps) {
  const [address, setAddress] = useState("");
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [campaignGoal, setCampaignGoal] = useState(0);
  const [totalRaised, setTotalRaised] = useState(0);
  const [donorCount, setDonorCount] = useState(0);

  const loadPayments = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/payments");
      if (!res.ok) throw new Error("Unable to load donations");
      const data = await res.json();
      setPayments(data || []);
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  };

  const loadCampaignMetrics = async () => {
    try {
      const contract = await getDonationTrackerContract();
      const [goal, raised, donors] = await Promise.all([
        contract.getGoal(),
        contract.getTotalRaised(),
        contract.getDonorCount(),
      ]);

      setCampaignGoal(Number(ethers.formatEther(goal)));
      setTotalRaised(Number(ethers.formatEther(raised)));
      setDonorCount(Number(donors));
    } catch (err) {
      console.error("Unable to load campaign metrics", err);
    }
  };

  useEffect(() => {
    void loadPayments();
    void loadCampaignMetrics();
  }, []);

  const paymentTotalRaised = useMemo(
    () => payments.reduce((sum, payment) => sum + payment.amount, 0),
    [payments]
  );

  const displayedTotalRaised = totalRaised > 0 ? totalRaised : paymentTotalRaised;
  const displayedDonorCount = donorCount > 0 ? donorCount : payments.length;

  const handleDonationSuccess = async () => {
    await loadPayments();
    await loadCampaignMetrics();
  };

  return (
    <div className="p-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-8">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-500">ImpactLedger Campaign</p>
          <h1 className="text-3xl font-bold text-slate-950">Help fund clean water access</h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Your support can help bring safe water and sanitation to communities that need it most.
          </p>
        </div>
        <WalletConnect address={address} onConnect={setAddress} onDisconnect={() => setAddress("")} />
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.3fr_0.9fr]">
        <div className="space-y-6">
          <CampaignProgress totalRaised={displayedTotalRaised} goal={campaignGoal || 50} />
          <CampaignStats totalRaised={displayedTotalRaised} donorCount={displayedDonorCount} paymentCount={payments.length} />
          <DonationForm
            address={address}
            onWalletConnected={setAddress}
            onDonationSuccess={handleDonationSuccess}
          />
        </div>

        {showHistory && (
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">Campaign summary</h2>
              <p className="mt-3 text-slate-600">
                Every contribution is visible and publicly verifiable, so supporters can follow the impact from start to finish.
              </p>
            </div>
            <DonationHistory payments={payments} loading={loading} error={error} />
          </div>
        )}
      </div>
    </div>
  );
}
