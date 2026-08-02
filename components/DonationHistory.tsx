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
  blockNumber: number;
  logIndex: number;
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
            user: event.args.donor,
            amount: ethers.formatEther(event.args.amount),
            txHash: event.transactionHash,
            blockNumber: event.blockNumber,
            logIndex: event.index,
          });
        }
        //withdrawal
        for (const log of withdrawLogs) {
          const event = log as EventLog;
          history.push({
            type: "withdraw",
            user: event.args.to,
            amount: ethers.formatEther(event.args.amount),
            txHash: event.transactionHash, 
            blockNumber: event.blockNumber,
            logIndex: event.index,
          });
        }

        history.sort((a, b) => b.blockNumber - a.blockNumber || b.logIndex - a.logIndex);
        setTransactions(history.slice(0, 5));

        //Listen for new deposits
        contract.on("DonationReceived", (user, amount, timestamp, event) => {
          setTransactions((prev) => [
            {
              type: "Deposit" as const,
              user,
              amount: ethers.formatEther(amount),
              txHash: event.log.transactionHash,
              blockNumber: event.log.blockNumber,
              logIndex: event.log.index,
            },
          ...prev, ].slice(0, 5));
        });


        // Listen for new withdrawals
        contract.on ("Withdrawal", (user, amount, timestamp, event) => {
          setTransactions((prev)=> [
            {
              type: "withdraw" as const,
              user,
              amount: ethers.formatEther(amount),
              txHash: event.log.transactionHash,
              blockNumber: event.log.blockNumber,
              logIndex: event.log.index,
            },
          ...prev, ] .slice(0, 5));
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
    <div className="overflow-x-auto rounded-3xl bg-white/90 border border-slate-200 bg-white p-4 shadow-sm text-black">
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

    </div>
  );
}
