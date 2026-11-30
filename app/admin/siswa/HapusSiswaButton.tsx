"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { hapusSiswa } from "./actions";

export default function HapusSiswaButton({
  id,
  nama,
}: {
  id: number;
  nama: string;
}) {
  const router = useRouter();

  const [memuat, setMemuat] = useState(false);
  const [pesan, setPesan] = useState("");

  async function handleHapus() {
    const konfirmasi = window.confirm(
      `Apakah kamu yakin ingin menghapus siswa ${nama}? Seluruh jurnal milik siswa ini juga akan terhapus.`,
    );

    if (!konfirmasi) return;

    setMemuat(true);
    setPesan("");

    try {
      const hasil = await hapusSiswa(id);

      setPesan(hasil.pesan);

      if (hasil.berhasil) {
        router.refresh();
      }
    } catch {
      setPesan("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setMemuat(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleHapus}
        disabled={memuat}
        className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
      >
        {memuat ? "Menghapus..." : "Hapus"}
      </button>

      {pesan && <p className="mt-2 max-w-48 text-xs text-red-600">{pesan}</p>}
    </div>
  );
}
