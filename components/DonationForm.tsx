"use client";

import { useEffect, useMemo, useState } from "react";
import { connectWallet } from "@/lib/web3";
import { ethers } from "ethers";
import { getDonationTrackerContract } from "@/lib/contract";

type DonationFormProps = {
  address?: string;
  onWalletConnected?: (address: string) => void;
  onDonationSuccess?: () => void;
};

type StatusState = {
  type: "idle" | "info" | "success" | "error";
  message: string;
};

export default function DonationForm({
  address: externalAddress = "",
  onWalletConnected,
  onDonationSuccess,
}: DonationFormProps) {
  const [address, setAddress] = useState(externalAddress);
  const [amount, setAmount] = useState("0.01");
  const [status, setStatus] = useState<StatusState>({ type: "idle", message: "" });
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    setAddress(externalAddress);
  }, [externalAddress]);

  const isAmountValid = useMemo(() => {
    const parsed = Number(amount);
    return amount.trim() !== "" && Number.isFinite(parsed) && parsed > 0;
  }, [amount]);

  const isWalletValid = useMemo(() => Boolean(address && ethers.isAddress(address)), [address]);

  const handleConnect = async () => {
    try {
      const res = await connectWallet();
      setAddress(res.address);
      onWalletConnected?.(res.address);
      setStatus({ type: "idle", message: "" });
    } catch (e) {
      setStatus({ type: "error", message: String(e) });
    }
  };

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);

    if (!isWalletValid) {
      setStatus({ type: "error", message: "Connect a valid wallet address before donating." });
      return;
    }

    if (!isAmountValid) {
      setStatus({ type: "error", message: "Enter a donation amount greater than zero." });
      return;
    }

    try {
      setPending(true);
      setStatus({ type: "info", message: "Requesting MetaMask confirmation..." });
      const { signer } = await connectWallet();
      const contract = await getDonationTrackerContract(signer);
      const tx = await contract.donate({ value: ethers.parseEther(amount) });

      setStatus({ type: "info", message: "Transaction submitted. Waiting for confirmation..." });
      await tx.wait();

      const response = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number(amount),
          reference: tx.hash,
          hashProof: ethers.keccak256(ethers.toUtf8Bytes(tx.hash)),
          wallet: address,
          contractAddress: process.env.NEXT_PUBLIC_DONATION_TRACKER_ADDRESS || process.env.NEXT_PUBLIC_PROOF_ADDRESS || undefined,
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.error || "Unable to record donation");
      }

      setSaved(true);
      setStatus({ type: "success", message: `Donation confirmed. Transaction: ${tx.hash}` });
      onDonationSuccess?.();
    } catch (err) {
      setStatus({ type: "error", message: String(err) });
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-lg shadow-slate-200/20 backdrop-blur-sm">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Donate to the campaign</h2>
        <p className="mt-2 text-sm text-slate-500">
          Connect your wallet, confirm the donation in MetaMask, and make your support visible and verifiable to everyone.
        </p>
      </div>

      {!address && (
        <button
          onClick={handleConnect}
          className="mb-4 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Connect Wallet
        </button>
      )}

      {address && (
        <div className="mb-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
          Connected wallet: <span className="font-semibold text-slate-900">{address}</span>
        </div>
      )}

      <form onSubmit={handleDonate} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Amount (ETH)</label>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 focus:border-cyan-500 focus:outline-none"
            inputMode="decimal"
            placeholder="0.01"
          />
        </div>
        <button
          type="submit"
          disabled={pending || !isWalletValid || !isAmountValid}
          className="w-full rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {pending ? "Processing donation..." : "Donate now"}
        </button>
        {status.message && (
          <p
            className={`text-sm ${
              status.type === "error"
                ? "text-red-700"
                : status.type === "success"
                  ? "text-green-700"
                  : "text-slate-700"
            }`}
          >
            {status.message}
          </p>
        )}
        {saved && <p className="text-sm text-green-700">Donation recorded successfully.</p>}
      </form>
    </div>
  );
}
