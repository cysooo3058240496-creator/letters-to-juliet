import Link from "next/link";
import { notFound } from "next/navigation";
import { SetupNotice } from "@/components/SetupNotice";
import { formatDate } from "@/lib/format";
import { requireAdmin } from "@/lib/auth";
import { getSupabaseAdmin, isMissingSupabaseConfig } from "@/lib/supabase";
import { deleteLetter, updateLetter } from "../../actions";

export default async function AdminLetterPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const query = await searchParams;

  try {
    const supabase = getSupabaseAdmin();
    const { data: letter, error } = await supabase.from("letters").select("*").eq("id", id).single();

    if (error || !letter) notFound();

    return (
      <main className="mx-auto max-w-5xl px-5 py-12">
        <Link href="/admin" className="text-sm text-wine underline">
          返回后台
        </Link>
        <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <section className="rounded-lg border border-ink/10 bg-white/78 p-6 shadow-soft sm:p-8">
            <div className="flex flex-wrap items-center gap-3 text-sm text-ink/55">
              <span className="rounded-full bg-rosepaper px-3 py-1 text-wine">{letter.category}</span>
              <span>{formatDate(letter.created_at)}</span>
              <span>{letter.nickname ? `昵称：${letter.nickname}` : "匿名来信"}</span>
            </div>
            <h1 className="mt-5 font-serif text-4xl text-ink">来信内容</h1>
            <p className="mt-5 whitespace-pre-wrap font-serif text-2xl leading-10 text-ink">{letter.content}</p>
            <div className="mt-7 rounded-lg bg-mist p-4 text-sm text-ink/62 break-all">私密链接：/letters/{letter.slug}</div>
          </section>

          <form action={updateLetter} className="rounded-lg border border-ink/10 bg-white/78 p-6 shadow-soft sm:p-8">
            <input type="hidden" name="id" value={letter.id} />
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-serif text-3xl text-ink">写回信</h2>
              {query?.saved ? <span className="rounded-full bg-moss/10 px-3 py-1 text-sm text-moss">已保存</span> : null}
            </div>
            <label className="mt-6 block">
              <span className="text-sm font-medium text-ink/70">管理员回信</span>
              <textarea
                name="reply"
                rows={12}
                defaultValue={letter.reply || ""}
                placeholder="写一封温柔、诚实的回信。"
                className="mt-2 w-full rounded-lg border-ink/15 bg-white px-4 py-3 leading-7 text-ink focus:border-wine focus:ring-wine"
              />
            </label>
            <p className="mt-5 rounded-lg bg-mist p-4 text-sm leading-6 text-ink/58">
              保存后，这封回信会出现在寄信人的专属信箱里。只有拿到私密链接或信箱码的人能打开。
            </p>
            <button type="submit" className="mt-7 w-full rounded-full bg-wine px-6 py-3 text-sm font-medium text-white transition hover:bg-ink">
              保存回信
            </button>
          </form>
        </div>

        <section className="mt-6 rounded-lg border border-red-200 bg-red-50/70 p-6">
          <p className="font-serif text-2xl text-red-900">从后台移除</p>
          <p className="mt-2 text-sm leading-6 text-red-800/75">移除后，这封信只会从你的后台列表消失；寄信人的专属信箱仍然可以照常看到。</p>
          <form action={deleteLetter} className="mt-4">
            <input type="hidden" name="id" value={letter.id} />
            <button type="submit" className="rounded-full bg-red-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-950">
              从后台移除
            </button>
          </form>
        </section>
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
