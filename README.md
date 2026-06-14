# 匿名来信与回信 MVP

一个基于 Next.js、TypeScript、Tailwind CSS、Supabase、Vercel 的匿名来信与回信网站。

## 本地启动

1. 安装依赖。
2. 复制 `.env.example` 为 `.env.local`，填写：
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_PASSWORD`
   - `NEXT_PUBLIC_SITE_URL`
3. 在 Supabase SQL Editor 执行 `supabase/schema.sql`。
4. 运行开发服务。

```bash
npm run dev
```

## 页面

- `/` 首页
- `/write` 写信页
- `/sent/[slug]` 提交成功页
- `/letters/[slug]` 私密查看回复页
- `/wall` 公开信件墙
- `/admin` 管理后台
- `/admin/login` 管理员登录

## 部署到 Vercel

把 `.env.example` 中的变量配置到 Vercel Project Settings -> Environment Variables。生产环境请使用强密码作为 `ADMIN_PASSWORD`，并只在服务端使用 Supabase service role key。
