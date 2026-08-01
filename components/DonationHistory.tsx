"use client";

import { useEffect, useRef, useState } from "react";
import { ethers } from "ethers";
import { getDonationReadContract } from "@/lib/contract";
import { EventLog } from "ethers";

interface Transaction{
  type: "Deposit" | "withdraw";
  user: string;
  amount: string;
  txHash: string;
}




export default function DonationHistory() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const hasLoaded = useRef(false);

  useEffect(() => {
    if (hasLoaded.current) return;
    hasLoaded.current = true;


    let contract: ethers.Contract;
    async function loadEvents() {
      try{
        contract = await getDonationReadContract();
        const provider = contract.runner as ethers.Provider;
        const latestBlock = await provider.getBlockNumber();
        const deployBlock = await Number(process.env.NEXT_PUBLIC_DONATION_BLOCK);
        const STEP = 9000;
        const donateLogs = [];
        const withdrawLogs = [];

        for (let from = deployBlock; from <= latestBlock; from += STEP){
          const to = Math.min(from + STEP-1, latestBlock);
          const donations = await contract.queryFilter(contract.filters.DonationReceived(), from, to);
          const withdrawals = await contract.queryFilter(contract.filters.Withdrawal(), from, to);
          donateLogs.push(...donations);
          withdrawLogs.push(...withdrawals);
          await new Promise((resolve) => setTimeout(resolve, 300));

        }
        const history: Transaction[] = [];
        // Deposit events
        for (const log of donateLogs) {
          const event = log as EventLog;
          history.push({
            type: 'Deposit',
            user: event.args.user,
            amount: ethers.formatEther(event.args.amount),
            txHash: event.transactionHash,
          });
        }
        //withdrawal
        for (const log of withdrawLogs) {
          const event = log as EventLog;
          history.push({
            type: "withdraw",
            user: event.args.user,
            amount: ethers.formatEther(event.args.amount),
            txHash: event.transactionHash, 
          });
        }
        history.sort((a,b) => b.txHash.localeCompare(a.txHash));
        setTransactions(history);

        //Listen for new deposits
        contract.on("DonationReceived", (user, amount, event) => {
          setTransactions((prev) => [
            {
              type: "Deposit", user, amount: ethers.formatEther(amount), txHash: event.log.transactionHash
            },
          ...prev, ]);
        });
        // Listen for new withdrawals
        contract.on ("withdrawal", (user, amount, event) => {
          setTransactions((prev)=> [
            {
              type: "withdraw", user, amount: ethers.formatEther(amount),
              txHash: event.log.transactionHash,
            },
          ...prev, ]);
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadEvents();
    return() => {
      if (contract){
        contract.removeAllListeners("DonationReceived");
        contract.removeAllListeners("Withdrawal");
      }
    };
  }, []);



  return (
    <div className="overflow-x-auto rounded border border-slate-200 bg-white p-4 shadow-sm text-black">
      <h2 className="text-lg font-semibold mb-4">Donation history</h2>
      {loading ? (<p>Loading transactions...</p>)
    :
    transactions.length === 0 ? (
      <p>No transactions found</p>  
    ): (
      <div className="space-y-4">
        {transactions.map((tx, index) => {
          return (
            <div key={index} className="rounded border p-3">
              <div className="flex justify-between">
                <span className={tx.type === 'Deposit' ? "font-bold text-green-600" : "font-bold text-red-600"}> {tx.type} </span>
                <span>{tx.amount}</span>
              </div>
            </div>
          )
        })}
      </div>
    )
    }
      {/* <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="py-2">Amount (ETH)</th>
            <th className="py-2">Tx hash</th>
            <th className="py-2">Type</th>
            <th className="py-2">User</th>
          </tr>
        </thead>
        <tbody>
          {displayedPayments.map((payment) => (
            <tr key={payment.id} className="border-b border-slate-100">
              <td className="py-3 font-medium">{payment.amount.toFixed(4)}</td>
              <td className="py-3 break-all">{payment.reference}</td>
              <td className="py-3">{payment.hashProof ?? "-"}</td>
              <td className="py-3 text-slate-600">
                {new Date(payment.createdAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table> */}
    </div>
  );
}
