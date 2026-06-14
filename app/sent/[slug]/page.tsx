import Link from "next/link";
import { headers } from "next/headers";

function getBaseUrl(headerList: Headers) {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  const host = headerList.get("host") || "localhost:3000";
  const protocol = headerList.get("x-forwarded-proto") || "http";
  return `${protocol}://${host}`;
}

export default async function SentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const headerList = await headers();
  const privateUrl = `${getBaseUrl(headerList)}/letters/${slug}`;

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-5 py-12">
      <section className="w-full rounded-lg border border-ink/10 bg-white/78 p-7 shadow-soft sm:p-10">
        <p className="text-sm uppercase tracking-[0.22em] text-wine/70">Sent</p>
        <h1 className="mt-3 font-serif text-5xl text-ink">信已经寄出</h1>
        <p className="mt-5 leading-7 text-ink/68">
          这台设备已经记住了你的专属信箱。以后回到首页点“信箱”，就能看到自己的来信和回信。
        </p>
        <p className="mt-4 leading-7 text-ink/55">下面这条私密链接可以作为备用，请妥善保存。</p>
        <div className="mt-6 rounded-lg border border-ink/10 bg-mist p-4 text-sm leading-6 text-ink/80 break-all">{privateUrl}</div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/letters/${slug}`} className="rounded-full bg-wine px-6 py-3 text-sm font-medium text-white transition hover:bg-ink">
            打开我的信箱
          </Link>
          <Link href="/write" className="rounded-full border border-ink/20 bg-white px-6 py-3 text-sm font-medium text-ink transition hover:bg-mist">
            再写一封
          </Link>
        </div>
      </section>
    </main>
  );
}
