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

type DonationRecord = {
  donor: string;
  amount: number;
  timestamp: number;
};

type CampaignShellProps = {
  showHistory?: boolean;
};

export default function CampaignShell({ showHistory = true }: CampaignShellProps) {
  const [address, setAddress] = useState("");
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [contractDonations, setContractDonations] = useState<DonationRecord[]>([]);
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

  const loadContractDonations = async () => {
    try {
      const contract = await getDonationTrackerContract();
      const history = await contract.getDonationHistory();
      setContractDonations(
        history.map((item: any) => ({
          donor: item.donor,
          amount: Number(ethers.formatEther(item.amount)),
          timestamp: Number(item.timestamp),
        }))
      );
    } catch (err) {
      console.error("Unable to load contract donation history", err);
    }
  };

  useEffect(() => {
    void loadPayments();
    void loadCampaignMetrics();
    void loadContractDonations();

    const interval = window.setInterval(() => {
      void loadPayments();
      void loadCampaignMetrics();
      void loadContractDonations();
    }, 15000);

    return () => window.clearInterval(interval);
  }, []);

  const displayedTotalRaised = totalRaised;
  const displayedDonorCount = donorCount;
  const displayedDonationCount = contractDonations.length;

  const handleDonationSuccess = async () => {
    await loadPayments();
    await loadCampaignMetrics();
    await loadContractDonations();
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.15),_transparent_35%),linear-gradient(135deg,_#020617_0%,_#0f172a_40%,_#111827_100%)] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/20 backdrop-blur-xl lg:flex-row lg:items-end lg:justify-between lg:p-8">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">ImpactLedger Campaign</p>
            <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Help fund clean water access and lasting impact.
            </h1>
            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              Every contribution is visible, verifiable, and tied to a transparent record of progress.
            </p>
          </div>
          <WalletConnect address={address} onConnect={setAddress} onDisconnect={() => setAddress("")} />
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.25fr_0.85fr]">
          <div className="space-y-6">
            <CampaignProgress totalRaised={displayedTotalRaised} goal={campaignGoal || 50} />
            <CampaignStats totalRaised={displayedTotalRaised} donorCount={displayedDonorCount} paymentCount={displayedDonationCount} />
            <DonationForm
              address={address}
              onWalletConnected={setAddress}
              onDonationSuccess={handleDonationSuccess}
            />
          </div>

          {showHistory && (
            <div className="space-y-6">
              <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
                <h2 className="text-lg font-semibold text-white">Campaign overview</h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Supporters can follow donations in real time and see how each contribution contributes to the larger mission.
                </p>
                <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-4 text-sm text-cyan-200">
                  <p className="font-medium">Verified transparency</p>
                  <p className="mt-1 text-cyan-100/90">Every action is recorded with a public proof trail for accountability.</p>
                </div>
              </div>
              <DonationHistory donations={contractDonations} loading={loading} error={error} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
