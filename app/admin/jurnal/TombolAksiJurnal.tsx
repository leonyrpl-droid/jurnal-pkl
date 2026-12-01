"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ubahStatusJurnal } from "./actions";

type Props = {
  id: number;
  status: string;
};

export default function TombolAksiJurnal({ id, status }: Props) {
  const router = useRouter();

  const [loading, startTransition] = useTransition();
  const [pesan, setPesan] = useState("");
  const [catatan, setCatatan] = useState("");
  const [tampilForm, setTampilForm] = useState(false);

  function prosesStatus(statusBaru: "disetujui" | "revisi") {
    setPesan("");

    if (statusBaru === "revisi" && catatan.trim().length < 5) {
      setPesan("Alasan revisi minimal 5 karakter.");
      return;
    }

    startTransition(async () => {
      const hasil = await ubahStatusJurnal(
        id,
        statusBaru,
        statusBaru === "revisi" ? catatan : "",
      );

      setPesan(hasil.pesan);

      if (hasil.berhasil) {
        setTampilForm(false);
        setCatatan("");
        router.refresh();
      }
    });
  }

  if (status === "disetujui") {
    return (
      <p className="text-sm font-medium text-green-700">
        Jurnal sudah disetujui.
      </p>
    );
  }

  return (
    <div className="mt-5 border-t pt-4">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          disabled={loading}
          onClick={() => prosesStatus("disetujui")}
          className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? "Memproses..." : "Setujui"}
        </button>

        <button
          type="button"
          disabled={loading}
          onClick={() => {
            setPesan("");
            setTampilForm(!tampilForm);
          }}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
        >
          Minta Revisi
        </button>
      </div>

      {tampilForm && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4">
          <label className="mb-2 block text-sm font-semibold text-gray-800">
            Alasan Revisi
          </label>

          <textarea
            value={catatan}
            onChange={(e) => setCatatan(e.target.value)}
            rows={3}
            maxLength={500}
            placeholder="Tuliskan alasan jurnal perlu diperbaiki..."
            className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm outline-none focus:border-red-500"
          />

          <p className="mt-1 text-xs text-gray-500">
            Minimal 5 karakter. Maksimal 500 karakter.
          </p>

          <button
            type="button"
            disabled={loading}
            onClick={() => prosesStatus("revisi")}
            className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? "Mengirim..." : "Kirim Catatan Revisi"}
          </button>
        </div>
      )}

      {pesan && <p className="mt-3 text-sm text-gray-600">{pesan}</p>}
    </div>
  );
}
