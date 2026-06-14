import Link from "next/link";
import type { Letter } from "@/lib/types";
import { excerpt, formatDate } from "@/lib/format";

export function LetterCard({ letter, href }: { letter: Letter; href?: string }) {
  const body = (
    <article className="h-full rounded-lg border border-ink/10 bg-white/72 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex flex-wrap items-center gap-2 text-xs text-ink/55">
        <span className="rounded-full bg-rosepaper px-3 py-1 text-wine">{letter.category}</span>
        <span>{formatDate(letter.created_at)}</span>
      </div>
      <p className="mt-4 whitespace-pre-wrap font-serif text-xl leading-8 text-ink">{excerpt(letter.content, 130)}</p>
      {letter.reply ? (
        <p className="mt-4 border-l-2 border-moss/30 pl-4 text-sm leading-6 text-ink/65">{excerpt(letter.reply, 110)}</p>
      ) : (
        <p className="mt-4 text-sm text-ink/45">等待回信中</p>
      )}
    </article>
  );

  if (!href) return body;

  return (
    <Link href={href} className="block h-full">
      {body}
    </Link>
  );
}
