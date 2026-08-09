"use client";

import { useEffect, useState } from "react";
import { connectWallet } from "@/lib/web3";


export default function WalletConnect() {
   const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

    //connect wallet

    const handleConnect = async () => {
      try {
        setLoading(true);
        const {address} = await connectWallet();
        setAddress(address)
      } catch (error) {
        console.log(error);
        alert('failed to connect to wallet');
      } finally {
        setLoading(false);
      }
    };

    

  const handleDisconnect = () => {
    setAddress("");
  };


  useEffect(() => {
    if (typeof window === 'undefined' || !window.ethereum) return;

    //check if wallet is already connected

    window.ethereum.request({method: "eth_accounts" }).then((accounts) => {
      const accs = accounts as string [];
      if (accs.length > 0) {
        setAddress(accs[0]);
      }
    });

    //Listen for account changes

    const handleAccountsChanged = (...args: unknown []) => {
      const accounts = args[0] as string[];
      if (accounts.length === 0) {
        setAddress('');
      } else {
        setAddress(accounts[0]);
      }
    };
    window.ethereum.on?.("accountsChanged", handleAccountsChanged);
    return () => {
      window.ethereum?.removeListener?.(
        'accountsChanged', handleAccountsChanged
      );
    };
  }, []);



  return (
    <>
      {address ? (
        <button
          onClick={handleDisconnect}
          className="rounded-full border border-red-400/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-200 transition hover:bg-red-500/20"
        >
          Disconnect ({address.slice(0, 6)}...{address.slice(-4)})
        </button>
      ) : (
        <button
          onClick={handleConnect}
          disabled= {loading}
          className="rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
        >
          {loading ? "Connecting..." : "Connect Wallet"}
        </button>
      )}
    </>
  );
}
