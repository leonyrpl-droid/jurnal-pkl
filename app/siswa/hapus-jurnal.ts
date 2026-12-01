"use server";

import { revalidatePath } from "next/cache";
import { getSiswaSession } from "@/lib/get-siswa-session";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function hapusJurnal(jurnalId: number) {
  const siswaId = await getSiswaSession();

  if (!siswaId) {
    return {
      berhasil: false,
      pesan: "Sesi login berakhir. Silakan masuk kembali.",
    };
  }

  if (!Number.isSafeInteger(jurnalId) || jurnalId <= 0) {
    return {
      berhasil: false,
      pesan: "ID jurnal tidak valid.",
    };
  }

  const { data, error } = await supabaseAdmin
    .from("jurnal")
    .delete()
    .eq("id", jurnalId)
    .eq("siswa_id", siswaId)
    .in("status", ["diajukan", "revisi"])
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("ERROR HAPUS JURNAL:", error);

    return {
      berhasil: false,
      pesan: "Gagal menghapus jurnal. Silakan coba lagi.",
    };
  }

  if (!data) {
    return {
      berhasil: false,
      pesan: "Jurnal tidak ditemukan atau sudah disetujui admin.",
    };
  }

  revalidatePath("/siswa");

  return {
    berhasil: true,
    pesan: "Jurnal berhasil dihapus.",
  };
}
