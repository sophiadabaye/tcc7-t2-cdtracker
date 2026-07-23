"use client";

import { useEffect, useState } from "react";
import { connectWallet } from "@/lib/web3";

type WalletConnectProps = {
  address?: string;
  onConnect?: (address: string) => void;
  onDisconnect?: () => void;
};

export default function WalletConnect({
  address: externalAddress = "",
  onConnect,
  onDisconnect,
}: WalletConnectProps) {
  const [address, setAddress] = useState(externalAddress);

  useEffect(() => {
    setAddress(externalAddress || "");
  }, [externalAddress]);

  const handleConnect = async () => {
    const { address } = await connectWallet();
    setAddress(address);
    onConnect?.(address);
  };

  const handleDisconnect = () => {
    setAddress("");
    onDisconnect?.();
  };

  return (
    <>
      {address ? (
        <button
          onClick={handleDisconnect}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Disconnect ({address.slice(0, 6)}...)
        </button>
      ) : (
        <button
          onClick={handleConnect}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Connect Wallet
        </button>
      )}
    </>
  );
}
