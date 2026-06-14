import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const MAILBOX_COOKIE = "anonymous_letters_mailbox";

export default async function WallPage() {
  const cookieStore = await cookies();
  const mailboxSlug = cookieStore.get(MAILBOX_COOKIE)?.value;

  if (mailboxSlug) {
    redirect(`/letters/${mailboxSlug}`);
  }

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-5 py-12">
      <section className="w-full rounded-lg border border-ink/10 bg-white/78 p-7 shadow-soft sm:p-10">
        <p className="text-sm uppercase tracking-[0.22em] text-wine/70">Mailbox</p>
        <h1 className="mt-3 font-serif text-5xl text-ink">信箱</h1>
        <p className="mt-5 leading-7 text-ink/68">
          这只信箱会在你寄出第一封信后出现。用这台设备回来点“信箱”，就能看到属于你的来信和回信。
        </p>
        <p className="mt-4 leading-7 text-ink/55">
          如果你换了设备或清除了浏览器记录，也可以用寄信成功页保存的私密链接打开。
        </p>
        <Link href="/write" className="mt-8 inline-flex rounded-full bg-wine px-7 py-3 text-sm font-medium text-white shadow-soft transition hover:bg-ink">
          先寄一封信
        </Link>
      </section>
    </main>
  );
}
