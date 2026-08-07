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

const ETHERSCAN_API = "https://api.etherscan.io/v2/api";
const SEPOLIA_CHAIN_ID = 11155111;
const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_DONATION_ADDRESS!;
const API_KEY = process.env.NEXT_PUBLIC_ETHERSCAN_API_KEY!;

export default function DonationHistory() {
  

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const hasLoaded = useRef(false);

  useEffect(() => {
    if (hasLoaded.current) return;
    hasLoaded.current = true;


    let contract: ethers.Contract;


    async function fetchLogs(topic0: string) {
      const url = `${ETHERSCAN_API}?chainid=${SEPOLIA_CHAIN_ID}&module=logs&action=getLogs&address=${CONTRACT_ADDRESS}&fromBlock=0&toBlock=latest&topic0=${topic0}&apikey=${API_KEY}`;
      const res = await fetch(url);
      const data = await res.json();

      console.log("Etherscan raw response:", data);

      if (data.status !== "1") {
        // status "0" with message "No records found" is normal for no events yet
        return [];
      }
      return data.result;
    }

    async function loadEvents() {
      try {
        contract = getDonationReadContract();

        // Get topic hashes directly from the contract's ABI/interface
        const donationTopic = contract.filters.DonationReceived().fragment.topicHash;
        const withdrawalTopic = contract.filters.Withdrawal().fragment.topicHash;

        console.log("Donation topic:", donationTopic);
    console.log("Withdrawal topic:", withdrawalTopic);

        const [donationLogs, withdrawalLogs] = await Promise.all([
          fetchLogs(donationTopic),
          fetchLogs(withdrawalTopic),
        ]);

          console.log("Donation logs:", donationLogs);
    console.log("Withdrawal logs:", withdrawalLogs);

        const history: Transaction[] = [];
        for (const log of donationLogs) {
          const parsed = contract.interface.parseLog({
            topics: log.topics,
            data: log.data,
          });
          if (!parsed) continue;
          history.push({
            type: "Deposit",
            user: parsed.args.donor,
            amount: ethers.formatEther(parsed.args.amount),
            txHash: log.transactionHash,
            blockNumber: parseInt(log.blockNumber, 16),
            logIndex: parseInt(log.logIndex, 16),
          });
           }

        for (const log of withdrawalLogs) {
          const parsed = contract.interface.parseLog({
            topics: log.topics,
            data: log.data,
          });
          if (!parsed) continue;
          history.push({
            type: "withdraw",
            user: parsed.args.to,
            amount: ethers.formatEther(parsed.args.amount),
            txHash: log.transactionHash,
            blockNumber: parseInt(log.blockNumber, 16),
            logIndex: parseInt(log.logIndex, 16),
          });
        }

        history.sort((a, b) => b.blockNumber - a.blockNumber || b.logIndex - a.logIndex);
        setTransactions(history.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
      }, []);


  //   async function loadEvents() {
  //     try{
  //       contract = await getDonationReadContract();
  //       const provider = contract.runner as ethers.Provider;
  //       const latestBlock = await provider.getBlockNumber();
  //       const deployBlock = await Number(process.env.NEXT_PUBLIC_DONATION_BLOCK);
  //       const STEP = 9000;
  //       const donateLogs = [];
  //       const withdrawLogs = [];

  //       for (let from = deployBlock; from <= latestBlock; from += STEP){
  //         const to = Math.min(from + STEP-1, latestBlock);
  //         const donations = await contract.queryFilter(contract.filters.DonationReceived(), from, to);
  //         const withdrawals = await contract.queryFilter(contract.filters.Withdrawal(), from, to);
  //         donateLogs.push(...donations);
  //         withdrawLogs.push(...withdrawals);
  //         await new Promise((resolve) => setTimeout(resolve, 300));

  //       }
  //       const history: Transaction[] = [];
  //       // Deposit events
  //       for (const log of donateLogs) {
  //         const event = log as EventLog;
  //         history.push({
  //           type: 'Deposit',
  //           user: event.args.donor,
  //           amount: ethers.formatEther(event.args.amount),
  //           txHash: event.transactionHash,
  //           blockNumber: event.blockNumber,
  //           logIndex: event.index,
  //         });
  //       }
  //       //withdrawal
  //       for (const log of withdrawLogs) {
  //         const event = log as EventLog;
  //         history.push({
  //           type: "withdraw",
  //           user: event.args.to,
  //           amount: ethers.formatEther(event.args.amount),
  //           txHash: event.transactionHash, 
  //           blockNumber: event.blockNumber,
  //           logIndex: event.index,
  //         });
  //       }

  //       history.sort((a, b) => b.blockNumber - a.blockNumber || b.logIndex - a.logIndex);
  //       setTransactions(history.slice(0, 5));

  //       //Listen for new deposits
  //       contract.on("DonationReceived", (user, amount, timestamp, event) => {
  //         setTransactions((prev) => [
  //           {
  //             type: "Deposit" as const,
  //             user,
  //             amount: ethers.formatEther(amount),
  //             txHash: event.log.transactionHash,
  //             blockNumber: event.log.blockNumber,
  //             logIndex: event.log.index,
  //           },
  //         ...prev, ].slice(0, 5));
  //       });


  //       // Listen for new withdrawals
  //       contract.on ("Withdrawal", (user, amount, timestamp, event) => {
  //         setTransactions((prev)=> [
  //           {
  //             type: "withdraw" as const,
  //             user,
  //             amount: ethers.formatEther(amount),
  //             txHash: event.log.transactionHash,
  //             blockNumber: event.log.blockNumber,
  //             logIndex: event.log.index,
  //           },
  //         ...prev, ] .slice(0, 5));
  //       });
  //     } catch (err) {
  //       console.error(err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   }
  //   loadEvents();
  //   return() => {
  //     if (contract){
  //       contract.removeAllListeners("DonationReceived");
  //       contract.removeAllListeners("Withdrawal");
  //     }
  //   };
  // }, []);


  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
      <div className="border-b border-white/10 p-6">
        <h2 className="text-lg font-semibold text-white">Donation history</h2>
      </div>

      {loading ? (
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 text-sm text-slate-300 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
        Loading donation history...
      </div>
      )
    :
    transactions.length === 0 ? (
      <p className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 text-sm text-slate-300 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">Be the first donor to support this campaign</p>  
    ): (
      <div className="space-y-4">
        {transactions.map((tx, index) => {
          return (
            <div key={index} className="rounded border p-3">
              <div className="flex justify-between">
                <span className={tx.type === 'Deposit' ? "font-bold text-green-600" : "font-bold text-red-600"}> {tx.type} </span> <span><a  target="_blank" className="text-blue-600 underline cursor-pointer" href={`https://sepolia.etherscan.io/tx/${tx.txHash}`}>{tx.txHash.slice(0,10)}...</a></span>
                <span>{tx.amount}</span>
              </div>
            </div>
          )
        })}
      </div>
    )
    }
      {/* <div className="overflow-x-auto p-4">
        <table className="min-w-full text-left text-sm text-slate-300">
          <thead>
            <tr className="border-b border-white/10 text-slate-400">
              <th className="py-2 pr-3">Amount (ETH)</th>
              <th className="py-2 pr-3">Donor</th>
              <th className="py-2 pr-3">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((donation, index) => (
              <tr key={`${donation.donor}-${index}`} className="border-b border-white/10 last:border-b-0">
                <td className="py-3 pr-3 font-medium text-white">{donation.amount.toFixed(4)}</td>
                <td className="py-3 pr-3 break-all">{donation.donor}</td>
                <td className="py-3 text-slate-400">{new Date(donation.timestamp * 1000).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div> */}
    </div>
  );
}
