"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function ubahStatusJurnal(
  id: number,
  status: "disetujui" | "revisi",
  catatan: string = "",
) {
  const supabase = await createClient();

  // Periksa login admin
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  console.log("CEK LOGIN ADMIN:", {
    userAda: !!user,
    authError: authError?.message,
  });

  if (authError || !user) {
    return {
      berhasil: false,
      pesan: "Silakan login terlebih dahulu.",
    };
  }

  // Periksa role admin
  const { data: profil, error: errorProfil } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (errorProfil || profil?.role !== "admin") {
    console.error("ERROR PROFIL ADMIN:", errorProfil);

    return {
      berhasil: false,
      pesan: "Kamu tidak memiliki akses admin.",
    };
  }

  // Validasi ID jurnal
  if (!Number.isSafeInteger(id) || id <= 0) {
    return {
      berhasil: false,
      pesan: "ID jurnal tidak valid.",
    };
  }

  // Validasi catatan revisi
  const catatanBersih = catatan.trim();

  if (status === "revisi" && catatanBersih.length < 5) {
    return {
      berhasil: false,
      pesan: "Alasan revisi minimal 5 karakter.",
    };
  }

  // Simpan status dan catatan ke database
  const { data, error } = await supabase
    .from("jurnal")
    .update({
      status,
      catatan: status === "revisi" ? catatanBersih : null,
    })
    .eq("id", id)
    .select("id")
    .single();

  if (error || !data) {
    console.error("ERROR UBAH STATUS JURNAL:", error);

    return {
      berhasil: false,
      pesan: "Gagal mengubah status jurnal.",
    };
  }

  // Perbarui halaman
  revalidatePath("/admin/jurnal");
  revalidatePath("/siswa");

  return {
    berhasil: true,
    pesan:
      status === "disetujui"
        ? "Jurnal berhasil disetujui."
        : "Jurnal berhasil diminta revisi.",
  };
}
