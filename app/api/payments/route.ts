// import { prisma } from "@/lib/prisma";

// export async function GET() {
//   const payments = await prisma.payment.findMany({
//     orderBy: { createdAt: "desc" },
//   });
//   return Response.json(payments);
// }

// export async function POST(request: Request) {
//   const data = await request.json();
//   const { amount, reference, hashProof, wallet } = data;

//   if (!amount || !reference) {
//     return new Response(JSON.stringify({ error: "Missing payment fields" }), {
//       status: 400,
//       headers: { "Content-Type": "application/json" },
//     });
//   }

//   const userEmail = wallet
//     ? `donor+${wallet}@donation.local`
//     : "anonymous@donation.local";

//   const user = await prisma.user.upsert({
//     where: { email: userEmail },
//     update: { wallet: wallet ?? null },
//     create: {
//       name: wallet ? `Donor ${wallet.slice(0, 6)}` : "Anonymous donor",
//       email: userEmail,
//       wallet: wallet ?? null,
//     },
//   });

//   const payment = await prisma.payment.create({
//     data: {
//       amount: Number(amount),
//       reference,
//       hashProof: hashProof ?? null,
//       user: { connect: { id: user.id } },
//     },
//   });

//   return new Response(JSON.stringify(payment), {
//     status: 201,
//     headers: { "Content-Type": "application/json" },
//   });
// }
