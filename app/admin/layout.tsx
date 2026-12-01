import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import type { ReactNode } from "react";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  // Memastikan halaman dirender saat ada permintaan
  await connection();

  const supabase = await createClient();

  // Periksa login admin
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  // Periksa role admin
  const { data: profil, error: errorProfil } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (errorProfil || profil?.role !== "admin") {
    redirect("/login");
  }

  return <>{children}</>;
}
