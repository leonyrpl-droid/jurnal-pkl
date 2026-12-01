import Link from "next/link";
import { supabaseAdmin } from "@/lib/supabase-admin";
import TambahSiswaForm from "./siswa/TambahSiswaForm";
import TabelSiswa from "./siswa/TabelSiswa";

export const instant = false;

export default async function SiswaAdminPage() {
  const { data: dataSiswa, error } = await supabaseAdmin
    .from("siswa")
    .select("id, nama, kelas, tempat_pkl, pembimbing, kode")
    .order("nama", { ascending: true });

  if (error) {
    console.error("ERROR DATA SISWA:", error);
    throw new Error("Gagal mengambil data siswa dari database.");
  }

  const siswa = dataSiswa ?? [];

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/admin"
          className="mb-6 inline-block text-sm font-medium text-blue-700 hover:underline"
        >
          ← Kembali ke Dashboard
        </Link>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold text-blue-700">
              PANEL ADMIN
            </p>

            <h1 className="text-3xl font-bold text-gray-900">
              Manajemen Siswa
            </h1>

            <p className="mt-2 text-gray-500">
              Daftar siswa yang mengikuti praktik kerja lapangan.
            </p>
          </div>

          <TambahSiswaForm />
        </div>

        {/* TOTAL SISWA */}
        <div className="mb-6 rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Siswa</p>

          <p className="mt-2 text-3xl font-bold text-blue-700">
            {siswa.length}
          </p>
        </div>

        {/* TABEL DAN PENCARIAN SISWA */}
        <TabelSiswa dataSiswa={siswa} />
      </div>
    </main>
  );
}
