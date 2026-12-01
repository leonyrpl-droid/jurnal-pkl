"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { simpanEditJurnal } from "./actions";

type Props = {
  jurnal: {
    id: number;
    tanggal: string;
    kegiatan: string;
    kompetensi: string;
    durasi_jam: number;
  };
};

export default function FormEditJurnal({ jurnal }: Props) {
  const router = useRouter();
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setPesan("");

    try {
      const hasil = await simpanEditJurnal(jurnal.id, formData);

      setPesan(hasil.pesan);

      if (hasil.berhasil) {
        router.push("/siswa");
        router.refresh();
      }
    } catch (error) {
      console.error(error);
      setPesan("Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form action={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Tanggal Kegiatan
        </label>
        <input
          type="date"
          name="tanggal"
          defaultValue={jurnal.tanggal}
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-600"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Kegiatan PKL
        </label>
        <textarea
          name="kegiatan"
          defaultValue={jurnal.kegiatan}
          required
          minLength={30}
          maxLength={500}
          rows={5}
          placeholder="Tuliskan kegiatan PKL yang dilakukan..."
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-600"
        />
        <p className="mt-1 text-xs text-gray-500">
          Minimal 30 dan maksimal 500 karakter.
        </p>
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Kompetensi yang Diperoleh
        </label>
        <input
          type="text"
          name="kompetensi"
          defaultValue={jurnal.kompetensi}
          required
          minLength={3}
          maxLength={60}
          placeholder="Contoh: Perawatan mesin kendaraan"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-600"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Durasi Kegiatan (Jam)
        </label>
        <input
          type="number"
          name="durasi_jam"
          defaultValue={jurnal.durasi_jam}
          required
          min={1}
          max={10}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-600"
        />
      </div>

      {pesan && (
        <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
          {pesan}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Menyimpan..." : "Simpan Perubahan"}
        </button>

        <button
          type="button"
          onClick={() => router.push("/siswa")}
          className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-100"
        >
          Batal
        </button>
      </div>
    </form>
  );
}
