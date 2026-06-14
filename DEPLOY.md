# Deploy

This is the clean deployment copy for Vercel.

## Do not commit

- `.env.local`
- `.next`
- `node_modules`
- `.local-bin`

## Vercel environment variables

Set these in Vercel Project Settings -> Environment Variables:

```env
SUPABASE_URL=your Supabase project URL
SUPABASE_SERVICE_ROLE_KEY=your Supabase service_role key
ADMIN_PASSWORD=your admin password
NEXT_PUBLIC_SITE_URL=https://your-vercel-domain.vercel.app
```

Deploy once first if you do not know the Vercel URL yet. Then add `NEXT_PUBLIC_SITE_URL` and redeploy.

## Supabase

Run `supabase/schema.sql` in Supabase SQL Editor before using the site.
