import { ethers, type Signer } from "ethers";
import DonationTrackerABI from "../contracts/out/DonationTracker.sol/DonationTracker.json";

export const getDonationTrackerContract = async (signer?: Signer) => {
    if (typeof window === "undefined") {
        throw new Error("Must be used in browser");
    }
    if (!window.ethereum) {
        throw new Error("MetaMask is not installed");
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const activeSigner = signer ?? (await provider.getSigner().catch(() => null));

    const contractAddress = process.env.NEXT_PUBLIC_DONATION_TRACKER_ADDRESS || process.env.NEXT_PUBLIC_PROOF_ADDRESS;
    if (!contractAddress) {
        throw new Error("Donation tracker contract address not set in .env");
    }

    return new ethers.Contract(contractAddress, DonationTrackerABI.abi, activeSigner ?? provider);
};