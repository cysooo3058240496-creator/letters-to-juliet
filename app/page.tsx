import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <section className="relative min-h-[calc(100vh-73px)] overflow-hidden">
        <Image src="/images/letter-hero.png" alt="窗边书桌上的信纸和信封" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(247,242,236,0.90)_0%,rgba(247,242,236,0.66)_38%,rgba(247,242,236,0.28)_72%,rgba(247,242,236,0)_100%)]" />
        <div className="relative mx-auto flex min-h-[calc(100vh-73px)] max-w-6xl items-center px-5 py-16">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.22em] text-wine/80">Anonymous Letters</p>
            <h1 className="mt-5 font-serif text-5xl leading-tight text-ink sm:text-7xl">
              给朱丽叶的信
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/72">
              一封寄往远方的纸信。你可以匿名写下你的一切过往或此时的心事，无论快乐、悲伤、孤独、爱情或迷茫，期待你的来信。
              </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/write" className="rounded-full bg-wine px-6 py-3 text-sm font-medium text-white shadow-soft transition hover:bg-ink">
                寄信
              </Link>
              <Link href="/wall" className="rounded-full border border-ink/20 bg-white/70 px-6 py-3 text-sm font-medium text-ink transition hover:bg-white">
                信箱
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
