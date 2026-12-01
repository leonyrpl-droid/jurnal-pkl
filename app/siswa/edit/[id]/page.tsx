
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getSiswaSession } from "@/lib/get-siswa-session";
import { supabaseAdmin } from "@/lib/supabase-admin";
import FormEditJurnal from "@/app/siswa/edit/[id]/FormEditJurnal";

export const instant = false;

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditJurnalPage({ params }: Props) {
  const siswaId = await getSiswaSession();

  if (!siswaId) {
    redirect("/masuk");
  }

  const { id } = await params;
  const jurnalId = Number(id);

  if (!Number.isSafeInteger(jurnalId) || jurnalId <= 0) {
    notFound();
  }

  const { data: jurnal, error } = await supabaseAdmin
    .from("jurnal")
    .select("id, tanggal, kegiatan, kompetensi, durasi_jam, status, catatan")
    .eq("id", jurnalId)
    .eq("siswa_id", siswaId)
    .maybeSingle();

  if (error) {
    console.error("ERROR MENGAMBIL JURNAL:", error);
    throw new Error("Gagal mengambil data jurnal.");
  }

  if (!jurnal) {
    notFound();
  }

  if (jurnal.status === "disetujui") {
    redirect("/siswa");
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/siswa"
          className="mb-6 inline-block text-sm font-medium text-blue-700 hover:underline"
        >
          ← Kembali ke Dashboard
        </Link>

        <div className="rounded-2xl border bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold text-blue-700">
            JURNAL PRAKTIK KERJA LAPANGAN
          </p>

          <h1 className="mt-2 text-2xl font-bold text-gray-900">
            Edit Jurnal PKL
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Perbarui data kegiatan PKL yang sudah kamu catat.
          </p>

          {jurnal.status === "revisi" && jurnal.catatan && (
            <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4">
              <p className="font-semibold text-amber-800">
                Catatan revisi dari admin
              </p>
              <p className="mt-2 text-sm text-amber-700">
                {jurnal.catatan}
              </p>
            </div>
          )}

          <div className="mt-6">
            <FormEditJurnal
              jurnal={{
                id: jurnal.id,
                tanggal: jurnal.tanggal,
                kegiatan: jurnal.kegiatan,
                kompetensi: jurnal.kompetensi,
                durasi_jam: jurnal.durasi_jam,
              }}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
