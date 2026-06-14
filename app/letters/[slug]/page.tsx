import { notFound } from "next/navigation";
import { formatDate } from "@/lib/format";
import { getSupabaseAdmin, isMissingSupabaseConfig } from "@/lib/supabase";
import { SetupNotice } from "@/components/SetupNotice";

export default async function PrivateLetterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  try {
    const supabase = getSupabaseAdmin();
    const { data: letter, error } = await supabase.from("letters").select("*").eq("slug", slug).single();

    if (error || !letter) notFound();

    return (
      <main className="mx-auto max-w-4xl px-5 py-12">
        <p className="text-sm uppercase tracking-[0.2em] text-wine/70">Private Mailbox</p>
        <h1 className="mt-3 font-serif text-5xl text-ink">你的信箱</h1>
        <div className="mt-8 grid gap-6">
          <section className="rounded-lg border border-ink/10 bg-white/78 p-6 shadow-soft sm:p-8">
            <div className="flex flex-wrap items-center gap-3 text-sm text-ink/55">
              <span className="rounded-full bg-rosepaper px-3 py-1 text-wine">{letter.category}</span>
              <span>{formatDate(letter.created_at)}</span>
              {letter.nickname ? <span>署名：{letter.nickname}</span> : <span>匿名</span>}
            </div>
            <p className="mt-6 whitespace-pre-wrap font-serif text-2xl leading-10 text-ink">{letter.content}</p>
          </section>

          <section className="rounded-lg border border-moss/15 bg-white/72 p-6 shadow-soft sm:p-8">
            <p className="font-serif text-3xl text-moss">回信</p>
            {letter.reply ? (
              <>
                <p className="mt-2 text-sm text-ink/50">回复于 {formatDate(letter.replied_at)}</p>
                <p className="mt-5 whitespace-pre-wrap leading-8 text-ink/78">{letter.reply}</p>
              </>
            ) : (
              <p className="mt-5 leading-7 text-ink/62">这封信还在等待回信。你可以稍后再次打开这只属于你的信箱。</p>
            )}
          </section>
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
