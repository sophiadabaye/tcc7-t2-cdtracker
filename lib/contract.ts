"use client";

import { ethers } from "ethers";
import { getSigner, getProvider } from "@/lib/web3";


import DonationTrackerArtifacts from '@/contracts/out/DonationTracker.sol/DonationTracker.json';


const contractAddress = process.env.NEXT_PUBLIC_DONATION_ADDRESS!;
const SEPOLIA_CHAIN_ID = 11155111;
const provider = new ethers.JsonRpcProvider(process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL);

//Read-only Contract
export function getDonationReadContract() {
    return new ethers.Contract(
        process.env.NEXT_PUBLIC_DONATION_ADDRESS!,
        DonationTrackerArtifacts.abi,
        provider
    );
};

//write contract
export async function getDonationWriteContract() {
    const signer = await getSigner();
    const network = await signer.provider!.getNetwork();
    if (Number(network.chainId) !== SEPOLIA_CHAIN_ID) {
        throw new Error('Please switch to Metamask to sepolia');
    }
    return new ethers.Contract(
        contractAddress,
        DonationTrackerArtifacts.abi,
        signer
    );
}