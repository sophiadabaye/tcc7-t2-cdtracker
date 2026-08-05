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

  const donationAddress =
    process.env.NEXT_PUBLIC_DONATION_ADDRESS ||
    process.env.NEXT_PUBLIC_DONATION_TRACKER_ADDRESS ||
    process.env.NEXT_PUBLIC_PROOF_ADDRESS ||
    "Not configured";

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
      setStatus({ type: "info", message: "Connecting to your wallet and preparing the transaction..." });

      const wallet = await connectWallet();
      const connectedAddress = wallet.address;
      setAddress(connectedAddress);
      onWalletConnected?.(connectedAddress);

      const contract = await getDonationTrackerContract(wallet.signer);
      setStatus({ type: "info", message: "Please confirm the transaction in your wallet." });

      const tx = await contract.donate({ value: ethers.parseEther(amount) });
      setStatus({ type: "info", message: "Transaction submitted. Waiting for confirmation on Sepolia..." });

      await tx.wait();

      const response = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number(amount),
          reference: tx.hash,
          hashProof: ethers.keccak256(ethers.toUtf8Bytes(tx.hash)),
          wallet: connectedAddress,
          contractAddress: process.env.NEXT_PUBLIC_DONATION_TRACKER_ADDRESS || process.env.NEXT_PUBLIC_PROOF_ADDRESS || undefined,
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.error || "Unable to record donation");
      }

      setSaved(true);
      setStatus({ type: "success", message: `Donation confirmed on Sepolia. Transaction: ${tx.hash}` });
      onDonationSuccess?.();
    } catch (err) {
      setStatus({ type: "error", message: String(err) });
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">Donate to the campaign</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Connect your wallet, confirm the donation in MetaMask, and make your support visible and verifiable to everyone.
        </p>
      </div>

      {!address && (
        <button
          onClick={handleConnect}
          className="mb-4 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
        >
          Connect Wallet
        </button>
      )}

      <div className="mb-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
        <p className="font-medium text-slate-100">Donation receiver</p>
        <p className="truncate text-slate-300">{donationAddress}</p>
      </div>

      {address && (
        <div className="mb-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
          Connected wallet: <span className="font-semibold text-white">{address}</span>
        </div>
      )}

      <form onSubmit={handleDonate} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300">Amount (ETH)</label>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
            inputMode="decimal"
            placeholder="0.01"
          />
        </div>
        <button
          type="submit"
          disabled={pending || !isWalletValid || !isAmountValid}
          className="w-full rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-300"
        >
          {pending ? "Processing donation..." : "Donate now"}
        </button>
        {status.message && (
          <p
            className={`text-sm ${
              status.type === "error"
                ? "text-red-400"
                : status.type === "success"
                  ? "text-emerald-400"
                  : "text-slate-300"
            }`}
          >
            {status.message}
          </p>
        )}
        {saved && <p className="text-sm text-emerald-400">Donation recorded successfully.</p>}
      </form>
    </div>
  );
}
