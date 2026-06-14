import Link from "next/link";
import { LetterCard } from "@/components/LetterCard";
import { SetupNotice } from "@/components/SetupNotice";
import { logoutAdmin } from "./actions";
import { requireAdmin } from "@/lib/auth";
import { getSupabaseAdmin, isMissingSupabaseConfig } from "@/lib/supabase";

export default async function AdminPage() {
  await requireAdmin();

  try {
    const supabase = getSupabaseAdmin();
    const { data: letters, error } = await supabase
      .from("letters")
      .select("*")
      .neq("status", "archived")
      .order("created_at", { ascending: false });

    if (error) throw error;

    const total = letters?.length || 0;
    const waiting = letters?.filter((letter) => !letter.reply).length || 0;
    const replied = letters?.filter((letter) => letter.reply).length || 0;

    return (
      <main className="mx-auto max-w-6xl px-5 py-12">
        <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-wine/70">Dashboard</p>
            <h1 className="mt-3 font-serif text-5xl text-ink">管理后台</h1>
          </div>
          <form action={logoutAdmin}>
            <button className="rounded-full border border-ink/20 bg-white/70 px-5 py-2.5 text-sm text-ink hover:bg-white">退出登录</button>
          </form>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-ink/10 bg-white/72 p-5">
            <p className="text-sm text-ink/55">全部来信</p>
            <p className="mt-2 font-serif text-4xl text-ink">{total}</p>
          </div>
          <div className="rounded-lg border border-ink/10 bg-white/72 p-5">
            <p className="text-sm text-ink/55">待回复</p>
            <p className="mt-2 font-serif text-4xl text-wine">{waiting}</p>
          </div>
          <div className="rounded-lg border border-ink/10 bg-white/72 p-5">
            <p className="text-sm text-ink/55">已回复</p>
            <p className="mt-2 font-serif text-4xl text-moss">{replied}</p>
          </div>
        </div>

        {letters?.length ? (
          <div className="grid gap-5 md:grid-cols-2">
            {letters.map((letter) => (
              <LetterCard key={letter.id} letter={letter} href={`/admin/letters/${letter.id}`} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-ink/10 bg-white/70 p-8 text-ink/60">还没有收到来信。</div>
        )}

        <div className="mt-8 text-sm text-ink/55">
          用户专属信箱格式：<Link className="text-wine underline" href="/letters/example">/letters/slug</Link>
        </div>
      </main>
    );
  } catch (error) {
    if (isMissingSupabaseConfig(error)) {
      return (
        <main className="px-5 py-12">
          <SetupNotice />
        </main>
      );
    }
    throw error;
  }
}
