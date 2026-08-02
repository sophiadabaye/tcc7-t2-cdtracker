"use client";

import { useState } from "react";
import { connectWallet } from "@/lib/web3";
import { ethers } from "ethers";
import { getDonationWriteContract } from "@/lib/contract";


export default function DonationForm() {

  const [walletAddress, setWalletAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [withdrawLoading, setWithdrawLoading] = useState(false);
  const [withdrawStatus, setWithdrawStatus] = useState("");


  const [connectedWallet, setConnectedWallet] = useState("");
  const [saved, setSaved] = useState(false);



  const handleConnect = async () => {
    try {
      const {address} = await connectWallet();
      setWalletAddress(address)
      setConnectedWallet(address)
    } catch (error) {
      console.log(error);
      alert('failed to connect to wallet');
    }
  };

  const handleDeposit = async () => {
    try{
      if (!amount || Number(amount) <= 0) {
        alert("a valid ETH amount");
        return;
      }
      setLoading(true);
      setStatus("Connecting to contract...");

      const contract = await getDonationWriteContract();
      setStatus("Waiting for wallet to confirmation...");

      const tx = await contract.donate({
        value: ethers.parseEther(amount),
      });
      setStatus("Transaction submitted...");

      await tx.wait();
      setStatus("Deposit successful");
      setAmount("");
      } catch (error:any) {
      console.error(error);
      if (error.shortMessage){
        setStatus(error.shortMessage);
      } else {
    setStatus("Transaction failed.");}
  } finally {
    setLoading(false);      
    }

  }


  const handleWithdraw = async () => {
  try {
    if (!withdrawAmount || Number(withdrawAmount) <= 0) {
      alert("Enter a valid ETH amount");
      return;
    }
    setWithdrawLoading(true);
    setWithdrawStatus("Connecting to contract...");

    const contract = await getDonationWriteContract();
    setWithdrawStatus("Waiting for wallet confirmation...");

    const tx = await contract.withdraw(ethers.parseEther(withdrawAmount));
    setWithdrawStatus("Transaction submitted...");

    await tx.wait();
    setWithdrawStatus("Withdrawal successful");
    setWithdrawAmount("");
  } catch (error: any) {
    console.error(error);
    if (error.shortMessage) {
      setWithdrawStatus(error.shortMessage);
    } else {
      setWithdrawStatus("Withdrawal failed.");
    }
  } finally {
    setWithdrawLoading(false);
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

      {!walletAddress && (
        <button
          onClick={handleConnect}
          className="mb-4 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Connect Wallet 
        </button>
      )
    }

      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Donating from:</label>
          <input
            value={connectedWallet}
            onChange={(e) => setConnectedWallet(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 focus:border-cyan-500 text-black focus:outline-none"
            placeholder="0x1234..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">Amount (ETH)</label>
          <input
          type="number"
          step="0.0001"
          min="0"
          placeholder="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-300 text-black bg-slate-50 px-4 py-3 focus:border-cyan-500 focus:outline-none"
          />
        </div>
        <button
        onClick={handleDeposit}
          disabled={loading}
          type="button"
          className="w-full rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:bg-gray-400 disabled:text-white"
        >
          {loading ? "Donating..." : "Donate"}
        </button>
        {status && <p className="text-sm text-slate-700">{status}</p>}
        {saved && <p className="text-sm text-green-700">Donation recorded successfully.</p>}
      </form>

      {/* withdrawal section */}

      {(walletAddress === "0x928995c900e35cb8DE4a68a06d9a4c1E9CbcF187") && (

        <div className="py-10">
          <label className="block text-sm font-medium text-slate-700">Withdrawal Amount (ETH)</label>
          <input
          type="number"
          step="0.0001"
          min="0"
          placeholder="0.01"
            value={withdrawAmount}
            onChange={(e) => setWithdrawAmount(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-300 text-black bg-slate-50 px-4 py-3 focus:border-cyan-500 focus:outline-none"
          />

          <button
          onClick={handleWithdraw}
          disabled={withdrawLoading}
          type="button"
          className="w-full rounded-full bg-green-500 px-5 py-3 text-sm font-semibold text-slate-950 mt-6 transition hover:bg-green-300 disabled:bg-gray-400 disabled:text-white"
        >
         {loading ? "Withdrawing..." : "Withdraw"} 
        </button>
        {withdrawStatus && <p className="text-sm text-slate-700">{status}</p>}

        </div>
        
      )
    }
    </div>
  );
}
