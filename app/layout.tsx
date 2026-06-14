import type { Metadata } from "next";
import Link from "next/link";
import { isAdminAuthenticated } from "@/lib/auth";
import "./globals.css";

export const metadata: Metadata = {
  title: "给朱丽叶的信",
  description: "写下一封匿名来信，在私密链接里等待一封温柔回信。",
};

const navItems = [
  { href: "/write", label: "写信" },
  { href: "/wall", label: "信箱" },
];

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const isAdmin = await isAdminAuthenticated();
  const visibleNavItems = isAdmin ? [...navItems, { href: "/admin", label: "后台" }] : navItems;

  return (
    <html lang="zh-CN">
      <body className="font-sans antialiased">
        <header className="sticky top-0 z-40 border-b border-ink/10 bg-mist/86 backdrop-blur">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
            <Link href="/" className="font-serif text-lg tracking-wide text-ink sm:text-xl">
              给朱丽叶的信
            </Link>
            <div className="flex items-center gap-1 text-xs text-ink/70 sm:gap-4 sm:text-sm">
              {visibleNavItems.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-full px-2 py-2 transition hover:bg-white/70 hover:text-ink sm:px-3">
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </header>
        {children}
        <footer className="border-t border-ink/10 px-5 py-8 text-center text-sm text-ink/55">
          每一封信都会被认真保存；只有私密链接能打开专属信箱。
        </footer>
      </body>
    </html>
  );
}
