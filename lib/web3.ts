import { ethers } from "ethers";

const SEPOLIA_CHAIN_ID = 11155111;
const SEPOLIA_CHAIN_ID_HEX = "0xaa36a7";

const getEthereum = () => {
  if (typeof window === "undefined" || !window.ethereum) {
    throw new Error("MetaMask is not installed");
  }

  return window.ethereum as typeof window.ethereum & {
    request?: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
  };
};

export const getBrowserProvider = async () => {
  const ethereum = getEthereum();
  const provider = new ethers.BrowserProvider(ethereum);

  const network = await provider.getNetwork();
  if (Number(network.chainId) !== SEPOLIA_CHAIN_ID) {
    try {
      await ethereum.request?.({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: SEPOLIA_CHAIN_ID_HEX }],
      });
    } catch (switchError: unknown) {
      const code = typeof switchError === "object" && switchError !== null && "code" in switchError ? (switchError as { code?: number }).code : undefined;

      if (code === 4902) {
        await ethereum.request?.({
          method: "wallet_addEthereumChain",
          params: [
            {
              chainId: SEPOLIA_CHAIN_ID_HEX,
              chainName: "Sepolia",
              nativeCurrency: { name: "Sepolia Ether", symbol: "ETH", decimals: 18 },
              rpcUrls: [
                process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL ||
                  process.env.ETHEREUM_RPC_URL ||
                  process.env.SEPOLIA_RPC_URL ||
                  "https://ethereum-sepolia-rpc.publicnode.com",
              ],
              blockExplorerUrls: ["https://sepolia.etherscan.io"],
            },
          ],
        });
      } else {
        throw switchError;
      }
    }
  }

  return provider;
};

export const connectWallet = async () => {
  const provider = await getBrowserProvider();
  const accounts = await provider.send("eth_requestAccounts", []);
  const signer = await provider.getSigner();
  const address = ethers.getAddress(accounts[0]);

  return { provider, signer, address };
};