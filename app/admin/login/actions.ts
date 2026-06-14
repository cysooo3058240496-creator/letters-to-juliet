"use server";

import { redirect } from "next/navigation";
import { setAdminCookie, verifyAdminPassword } from "@/lib/auth";

export async function loginAdmin(formData: FormData) {
  const password = String(formData.get("password") || "");

  if (!verifyAdminPassword(password)) {
    redirect("/admin/login?error=1");
  }

  await setAdminCookie();
  redirect("/admin");
}
