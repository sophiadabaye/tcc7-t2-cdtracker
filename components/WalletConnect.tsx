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
