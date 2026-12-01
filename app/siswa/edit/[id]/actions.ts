"use server";

import { revalidatePath } from "next/cache";
import { getSiswaSession } from "@/lib/get-siswa-session";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { validasiJurnal } from "@/lib/validasi";

export async function simpanEditJurnal(jurnalId: number, formData: FormData) {
  const siswaId = await getSiswaSession();

  if (!siswaId) {
    return {
      berhasil: false,
      pesan: "Sesi login berakhir. Silakan masuk kembali.",
    };
  }

  if (!Number.isSafeInteger(jurnalId) || jurnalId <= 0) {
    return { berhasil: false, pesan: "ID jurnal tidak valid." };
  }

  const { data: jurnal, error: errorJurnal } = await supabaseAdmin
    .from("jurnal")
    .select("id, status")
    .eq("id", jurnalId)
    .eq("siswa_id", siswaId)
    .maybeSingle();

  if (errorJurnal || !jurnal) {
    return { berhasil: false, pesan: "Jurnal tidak ditemukan." };
  }

  if (jurnal.status === "disetujui") {
    return {
      berhasil: false,
      pesan: "Jurnal yang sudah disetujui tidak dapat diedit.",
    };
  }

  const tanggal = String(formData.get("tanggal") ?? "").trim();
  const kegiatan = String(formData.get("kegiatan") ?? "").trim();
  const kompetensi = String(formData.get("kompetensi") ?? "").trim();
  const durasi_jam = Number(formData.get("durasi_jam"));

  const pesanValidasi = validasiJurnal({
    tanggal,
    kegiatan,
    kompetensi,
    durasi_jam,
  });

  if (pesanValidasi) {
    return { berhasil: false, pesan: pesanValidasi };
  }

  const { data, error } = await supabaseAdmin
    .from("jurnal")
    .update({
      tanggal,
      kegiatan,
      kompetensi,
      durasi_jam,
      status: "diajukan",
      catatan: null,
    })
    .eq("id", jurnalId)
    .eq("siswa_id", siswaId)
    .neq("status", "disetujui")
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("ERROR EDIT JURNAL:", error);

    if (error.code === "23505") {
      return {
        berhasil: false,
        pesan: "Kamu sudah memiliki jurnal pada tanggal tersebut.",
      };
    }

    return {
      berhasil: false,
      pesan: "Gagal memperbarui jurnal. Silakan coba lagi.",
    };
  }

  if (!data) {
    return {
      berhasil: false,
      pesan: "Jurnal tidak dapat diperbarui. Silakan muat ulang halaman.",
    };
  }

  revalidatePath("/siswa");
  revalidatePath(`/siswa/edit/${jurnalId}`);

  return {
    berhasil: true,
    pesan: "Jurnal berhasil diperbarui dan dikirim kembali ke admin.",
  };
}
