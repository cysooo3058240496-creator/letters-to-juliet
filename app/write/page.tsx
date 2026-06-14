import { categories } from "@/lib/categories";
import { createLetter } from "./actions";

export default async function WritePage({ searchParams }: { searchParams?: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const error = params?.error;

  return (
    <main className="mx-auto max-w-4xl px-5 py-12">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.2em] text-wine/70">Write</p>
        <h1 className="mt-3 font-serif text-5xl text-ink">写一封匿名信</h1>
        <p className="mt-4 max-w-2xl leading-7 text-ink/65">昵称可以留空。提交后你会得到一条私密链接，请保存它，用来查看未来的回信。</p>
      </div>

      {error ? (
        <div className="mb-6 rounded-lg border border-wine/20 bg-white/80 p-4 text-sm text-wine">
          {error === "invalid"
            ? "请选择主题，并至少写下 10 个字。"
            : error === "config"
              ? "提交失败：还没有配置 Supabase 环境变量，请先填写 .env.local 后重启开发服务。"
              : "提交时遇到问题，请确认 Supabase 数据表已经创建后再试。"}
        </div>
      ) : null}

      <form action={createLetter} className="paper-texture rounded-lg border border-ink/10 bg-white/78 p-6 shadow-soft sm:p-8">
        <label className="block">
          <span className="text-sm font-medium text-ink/70">昵称，可选</span>
          <input
            name="nickname"
            type="text"
            maxLength={40}
            placeholder="例如：一位路过的人"
            className="mt-2 w-full rounded-lg border-ink/15 bg-white/80 px-4 py-3 text-ink placeholder:text-ink/35 focus:border-wine focus:ring-wine"
          />
        </label>

        <label className="mt-6 block">
          <span className="text-sm font-medium text-ink/70">主题</span>
          <select name="category" required className="mt-2 w-full rounded-lg border-ink/15 bg-white/80 px-4 py-3 text-ink focus:border-wine focus:ring-wine">
            <option value="">选择一个主题</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="mt-6 block">
          <span className="text-sm font-medium text-ink/70">信件内容</span>
          <textarea
            name="content"
            required
            minLength={10}
            rows={12}
            placeholder="把此刻最想被听见的话写下来。"
            className="mt-2 w-full rounded-lg border-ink/15 bg-white/80 px-4 py-3 leading-7 text-ink placeholder:text-ink/35 focus:border-wine focus:ring-wine"
          />
        </label>

        <div className="mt-8 flex justify-end">
          <button type="submit" className="rounded-full bg-wine px-7 py-3 text-sm font-medium text-white shadow-soft transition hover:bg-ink">
            寄出这封信
          </button>
        </div>
      </form>
    </main>
  );
}
