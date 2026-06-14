"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { clearAdminCookie, requireAdmin } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function logoutAdmin() {
  await clearAdminCookie();
  redirect("/admin/login");
}

export async function updateLetter(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get("id") || "");
  const reply = String(formData.get("reply") || "").trim();
  const status = reply ? "replied" : "new";

  if (!id) {
    redirect("/admin");
  }

  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from("letters")
    .update({
      reply: reply || null,
      status,
      replied_at: reply ? new Date().toISOString() : null,
    })
    .eq("id", id);

  if (error) throw error;

  revalidatePath("/admin");
  revalidatePath(`/admin/letters/${id}`);
  revalidatePath("/wall");
  redirect(`/admin/letters/${id}?saved=1`);
}

export async function deleteLetter(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get("id") || "");

  if (!id) {
    redirect("/admin");
  }

  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("letters").update({ status: "archived" }).eq("id", id);

  if (error) throw error;

  revalidatePath("/admin");
  revalidatePath("/wall");
  redirect("/admin?archived=1");
}
