"use client";

import { useEffect, useMemo, useState } from "react";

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
  payments: paymentsProp,
  loading: loadingProp,
  error: errorProp,
}: DonationHistoryProps) {
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const externalData = paymentsProp !== undefined;
  const enabled = externalData ? false : true;

  useEffect(() => {
    if (!enabled) return;

    const loadPayments = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/payments");
        if (!res.ok) throw new Error("Failed to load payments");
        const data = await res.json();
        setPayments(data || []);
      } catch (err) {
        setError(String(err));
      } finally {
        setLoading(false);
      }
    };

    loadPayments();
  }, [enabled]);

  const displayedPayments = externalData ? paymentsProp! : payments;
  const displayedLoading = externalData ? loadingProp ?? false : loading;
  const displayedError = externalData ? errorProp ?? "" : error;

  if (displayedLoading) {
    return <p>Loading donation history...</p>;
  }

  if (displayedError) {
    return <p className="text-red-600">{displayedError}</p>;
  }

  if (!displayedPayments.length) {
    return <p>No donations have been recorded yet.</p>;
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
          {displayedPayments.map((payment) => (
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
