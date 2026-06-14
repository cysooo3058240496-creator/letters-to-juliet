import { loginAdmin } from "./actions";

export default async function AdminLoginPage({ searchParams }: { searchParams?: Promise<{ error?: string }> }) {
  const params = await searchParams;

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md items-center px-5 py-12">
      <form action={loginAdmin} className="w-full rounded-lg border border-ink/10 bg-white/78 p-7 shadow-soft">
        <p className="text-sm uppercase tracking-[0.2em] text-wine/70">Admin</p>
        <h1 className="mt-3 font-serif text-4xl text-ink">管理员登录</h1>
        {params?.error ? <p className="mt-4 rounded-lg bg-rosepaper p-3 text-sm text-wine">密码不正确。</p> : null}
        <label className="mt-6 block">
          <span className="text-sm font-medium text-ink/70">后台密码</span>
          <input
            name="password"
            type="password"
            required
            className="mt-2 w-full rounded-lg border-ink/15 bg-white px-4 py-3 focus:border-wine focus:ring-wine"
          />
        </label>
        <button type="submit" className="mt-6 w-full rounded-full bg-wine px-6 py-3 text-sm font-medium text-white transition hover:bg-ink">
          登录
        </button>
      </form>
    </main>
  );
}
