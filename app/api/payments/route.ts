import { ethers } from "ethers";
import { prisma } from "@/lib/prisma";

const getProvider = () => {
  const rpcUrl = process.env.ETHEREUM_RPC_URL || process.env.SEPOLIA_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com";
  return new ethers.JsonRpcProvider(rpcUrl);
};

const verifyTransaction = async ({ reference, wallet, amount, contractAddress }: { reference: string; wallet: string; amount: number; contractAddress?: string }) => {
  const provider = getProvider();
  const receipt = await provider.getTransactionReceipt(reference);

  if (!receipt) {
    throw new Error("Transaction not found on-chain");
  }

  if (receipt.status !== 1) {
    throw new Error("Transaction was not successful");
  }

  const tx = await provider.getTransaction(reference);
  if (!tx || !tx.from) {
    throw new Error("Transaction details unavailable");
  }

  if (tx.from.toLowerCase() !== wallet.toLowerCase()) {
    throw new Error("Transaction sender does not match the connected wallet");
  }

  if (contractAddress && tx.to?.toLowerCase() !== contractAddress.toLowerCase()) {
    throw new Error("Transaction recipient does not match the DonationTracker contract");
  }

  if (ethers.toBigInt(tx.value) !== ethers.parseEther(String(amount))) {
    throw new Error("Transaction value does not match the donation amount");
  }

  return { receipt, tx };
};

export async function GET() {
  const payments = await prisma.payment.findMany({
    orderBy: { createdAt: "desc" },
  });
  return Response.json(payments);
}

export async function POST(request: Request) {
  const data = await request.json();
  const { amount, reference, hashProof, wallet, contractAddress } = data;

  if (!amount || !reference || !wallet) {
    return new Response(JSON.stringify({ error: "Missing payment fields" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (!ethers.isAddress(wallet)) {
    return new Response(JSON.stringify({ error: "Wallet address is invalid" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    await verifyTransaction({ reference, wallet, amount: Number(amount), contractAddress });
  } catch (error) {
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Transaction could not be verified" }), {
      status: 403,
      headers: { "Content-Type": "application/json" },
    });
  }

  const userEmail = `donor+${wallet}@donation.local`;

  const user = await prisma.user.upsert({
    where: { email: userEmail },
    update: { wallet },
    create: {
      name: `Donor ${wallet.slice(0, 6)}`,
      email: userEmail,
      wallet,
    },
  });

  const payment = await prisma.payment.create({
    data: {
      amount: Number(amount),
      reference,
      hashProof: hashProof ?? null,
      user: { connect: { id: user.id } },
    },
  });

  return new Response(JSON.stringify(payment), {
    status: 201,
    headers: { "Content-Type": "application/json" },
  });
}
