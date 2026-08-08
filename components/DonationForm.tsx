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
  const [txHash, setTxHash] = useState('');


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
      setStatus("Waiting for wallet confirmation...");

      const tx = await contract.donate({
        value: ethers.parseEther(amount),
      });
      setStatus("Transaction submitted...");

      const receipt = await tx.wait();
      setStatus("Deposit successful");
      setTxHash(receipt.hash);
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
    <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">Donate to the campaign</h2>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Connect your wallet, confirm the donation in MetaMask, and make your support visible and verifiable to everyone.
        </p>
      </div>

      {!walletAddress && (
        <button
          onClick={handleConnect}
          className="mb-4 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
        >
          Connect Wallet
        </button>
      )}


      {walletAddress && (
        <div className="mb-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
          Connected wallet: <span className="font-semibold text-white">{walletAddress}</span>
        </div>
      )}

        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-300">Amount (ETH)</label>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
            inputMode="decimal"
            placeholder="0.01"
            type="number"
            step="0.0001"
            min="0"
          />
        </div>
        <button
          onClick={handleDeposit}
          disabled={loading}
          type="button"
          className="w-full rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-300"
        >
          {loading ?  "Processing donation..." : "Donate now"}
        </button>
        {status && <p className="text-sm text-white text-slate-700">{status} <span>
          <a
          href={`https://sepolia.etherscan.io/tx/${txHash}`}
          target="_blank"
          rel="noopener noreferrer"
        className="cursor-pointer underline text-blue-400 pl-8">{txHash.slice(0, 12)}</a></span></p>}
        {saved && <p className="text-sm text-emerald-400">Donation recorded successfully.</p>}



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
        {withdrawStatus && <p className="text-sm text-slate-700">{withdrawStatus}</p>}

        </div>
        
      )
    }

    </div>
  );
}
