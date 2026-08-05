"use client";

import { useState } from "react";
import { connectWallet } from "@/lib/web3";

type WalletConnectProps = {
  address?: string;
  onConnect?: (address: string) => void;
  onDisconnect?: () => void;
};

export default function WalletConnect({
  address: externalAddress,
  onConnect,
  onDisconnect,
}: WalletConnectProps) {
  const isControlled = externalAddress !== undefined;
  const [internalAddress, setInternalAddress] = useState(externalAddress ?? "");
  const address = isControlled ? externalAddress : internalAddress;

  const handleConnect = async () => {
    const { address } = await connectWallet();
    if (!isControlled) {
      setInternalAddress(address);
    }
    onConnect?.(address);
  };

  const handleDisconnect = () => {
    if (!isControlled) {
      setInternalAddress("");
    }
    onDisconnect?.();
  };

  return (
    <>
      {address ? (
        <button
          onClick={handleDisconnect}
          className="rounded-full border border-red-400/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-200 transition hover:bg-red-500/20"
        >
          Disconnect ({address.slice(0, 6)}...)
        </button>
      ) : (
        <button
          onClick={handleConnect}
          className="rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
        >
          Connect Wallet
        </button>
      )}
    </>
  );
}
