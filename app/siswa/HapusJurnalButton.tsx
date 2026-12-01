"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { hapusJurnal } from "./hapus-jurnal";

type Props = {
  jurnalId: number;
};

export default function HapusJurnalButton({ jurnalId }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [pesan, setPesan] = useState("");

  async function handleHapus() {
    const yakin = window.confirm(
      "Apakah kamu yakin ingin menghapus jurnal ini?",
    );

    if (!yakin) return;

    setLoading(true);
    setPesan("");

    try {
      const hasil = await hapusJurnal(jurnalId);

      if (hasil.berhasil) {
        router.refresh();
      } else {
        setPesan(hasil.pesan);
      }
    } catch (error) {
      console.error("ERROR HAPUS JURNAL:", error);
      setPesan("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleHapus}
        disabled={loading}
        className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
      >
        {loading ? "Menghapus..." : "Hapus Jurnal"}
      </button>

      {pesan && <p className="mt-2 text-sm text-red-600">{pesan}</p>}
    </div>
  );
}
