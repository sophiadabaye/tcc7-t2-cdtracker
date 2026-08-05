"use client";

import { useEffect, useState } from "react";
import { fetchOnChainDonations, type OnChainDonation } from "@/lib/contract";
import DonationHistory from "@/components/DonationHistory";
import Navbar from "@/components/Navbar";

export default function DashboardPage() {
  const [donations, setDonations] = useState<OnChainDonation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDonations = async () => {
      try {
        setLoading(true);
        const data = await fetchOnChainDonations();
        setDonations(data);
      } catch (err) {
        console.error("Failed to load donations:", err);
        setError("Unable to load donation history. Please refresh.");
      } finally {
        setLoading(false);
      }
    };

    loadDonations();
  }, []);

  return (
    <>
      <Navbar />
      <DonationHistory donations={donations} loading={loading} error={error} />
    </>
  );
}
