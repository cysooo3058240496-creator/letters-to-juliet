export function SetupNotice() {
  return (
    <div className="mx-auto max-w-3xl rounded-lg border border-wine/20 bg-white/75 p-6 text-ink shadow-soft">
      <p className="font-serif text-2xl text-wine">需要连接 Supabase</p>
      <p className="mt-3 leading-7 text-ink/70">
        当前缺少 <code className="rounded bg-rosepaper px-1.5 py-0.5">SUPABASE_URL</code> 或{" "}
        <code className="rounded bg-rosepaper px-1.5 py-0.5">SUPABASE_SERVICE_ROLE_KEY</code>。
        按照 <code className="rounded bg-rosepaper px-1.5 py-0.5">.env.example</code> 配置后，再运行 Supabase 建表 SQL 即可使用。
      </p>
    </div>
  );
}
