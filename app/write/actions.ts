"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isLetterCategory } from "@/lib/categories";
import { getSupabaseAdmin, isMissingSupabaseConfig } from "@/lib/supabase";

const MAILBOX_COOKIE = "anonymous_letters_mailbox";

function createSlug() {
  return crypto.randomUUID().replaceAll("-", "").slice(0, 20);
}

export async function createLetter(formData: FormData) {
  const nickname = String(formData.get("nickname") || "").trim();
  const category = String(formData.get("category") || "").trim();
  const content = String(formData.get("content") || "").trim();

  if (!isLetterCategory(category) || content.length < 10) {
    redirect("/write?error=invalid");
  }

  const slug = createSlug();
  let supabase;
  try {
    supabase = getSupabaseAdmin();
  } catch (error) {
    if (isMissingSupabaseConfig(error)) {
      redirect("/write?error=config");
    }
    throw error;
  }

  const { error } = await supabase.from("letters").insert({
    slug,
    nickname: nickname || null,
    category,
    content,
    status: "new",
    is_public: false,
  });

  if (error) {
    redirect("/write?error=database");
  }

  const cookieStore = await cookies();
  cookieStore.set(MAILBOX_COOKIE, slug, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });

  redirect(`/sent/${slug}`);
}
