"use client";

type PaymentRecord = {
  id: string;
  amount: number;
  reference: string;
  hashProof: string | null;
  createdAt: string;
};

type DonationHistoryProps = {
  payments?: PaymentRecord[];
  loading?: boolean;
  error?: string;
};

export default function DonationHistory({
  payments = [],
  loading = false,
  error = "",
}: DonationHistoryProps) {
  if (loading) {
    return <p>Loading donation history...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  if (!payments.length) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
        Be the first donor to support this campaign.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold mb-4">Donation history</h2>
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="py-2">Amount (ETH)</th>
            <th className="py-2">Tx hash</th>
            <th className="py-2">Proof</th>
            <th className="py-2">Date</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((payment) => (
            <tr key={payment.id} className="border-b border-slate-100">
              <td className="py-3 font-medium">{payment.amount.toFixed(4)}</td>
              <td className="py-3 break-all">{payment.reference}</td>
              <td className="py-3">{payment.hashProof ?? "-"}</td>
              <td className="py-3 text-slate-600">
                {new Date(payment.createdAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
