"use client";

import { useEffect, useState } from "react";
import { connectWallet } from "@/lib/web3";
import { ethers } from "ethers";
import { getProofContract } from "@/lib/contract";

type DonationFormProps = {
  address?: string;
  onWalletConnected?: (address: string) => void;
  onDonationSuccess?: () => void;
};

export default function DonationForm({
  address: externalAddress = "",
  onWalletConnected,
  onDonationSuccess,
}: DonationFormProps) {
  const [address, setAddress] = useState(externalAddress);
  const [amount, setAmount] = useState("0.01");
  const [charity, setCharity] = useState(
    process.env.NEXT_PUBLIC_DONATION_ADDRESS || ""
  );
  const [status, setStatus] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setAddress(externalAddress);
  }, [externalAddress]);

  const handleConnect = async () => {
    try {
      const res = await connectWallet();
      setAddress(res.address);
      onWalletConnected?.(res.address);
      setStatus("");
    } catch (e) {
      setStatus(String(e));
    }
  };

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(false);

    try {
      if (!charity) {
        throw new Error("Please enter a charity address.");
      }

      setStatus("Sending transaction...");
      const { signer } = await connectWallet();
      const tx = await signer.sendTransaction({
        to: charity,
        value: ethers.parseEther(amount),
      });

      await tx.wait();
      setStatus(`Donation sent: ${tx.hash}`);

      let proofHash = null;
      const proofAddress = process.env.NEXT_PUBLIC_PROOF_ADDRESS;
      if (proofAddress) {
        setStatus((p) => p + " — storing proof...");
        const contract = await getProofContract();
        const hash = ethers.keccak256(ethers.toUtf8Bytes(tx.hash));
        proofHash = hash;
        const tx2 = await contract.storeProof(hash);
        await tx2.wait();
        setStatus((p) => p + " proof stored.");
      }

      await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number(amount),
          reference: tx.hash,
          hashProof: proofHash,
          wallet: address || undefined,
        }),
      });

      setSaved(true);
      onDonationSuccess?.();
    } catch (err) {
      setStatus(String(err));
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-lg shadow-slate-200/20 backdrop-blur-sm">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Donate to charity</h2>
        <p className="mt-2 text-sm text-slate-500">
          Connect your wallet and send ETH to a charity address. If a proof contract is configured, your donation will also store a proof hash.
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

      <form onSubmit={handleDonate} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Charity address</label>
          <input
            value={charity}
            onChange={(e) => setCharity(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 focus:border-cyan-500 focus:outline-none"
            placeholder="0x1234..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Amount (ETH)</label>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 focus:border-cyan-500 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Donate now
        </button>
        {status && <p className="text-sm text-slate-700">{status}</p>}
        {saved && <p className="text-sm text-green-700">Donation recorded successfully.</p>}
      </form>
    </div>
  );
}
