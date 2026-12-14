# NEXORA AI (Next.js + Tailwind + Supabase)

## 1. Supabase
1. Create a free project at supabase.com.
2. SQL Editor > paste `supabase/schema.sql` > Run. This creates the `leads` table with Row Level Security (the website can insert only, never read).
3. Settings > API: copy the Project URL and the `anon` public key.
4. Authentication > Users > Add user (or Invite): create each client's email and password. Authentication > URL Configuration: set Site URL to your live domain and add `https://YOUR-DOMAIN/portal` to Redirect URLs (needed for password reset).

## 2. .env.local
Copy `.env.example` to `.env.local` and fill it in:

    NEXT_PUBLIC_SUPABASE_URL=...
    NEXT_PUBLIC_SUPABASE_ANON_KEY=...
    NEXT_PUBLIC_WEBHOOK_URL=...
    NEXT_PUBLIC_SITE_URL=https://your-domain

Note: anything starting with NEXT_PUBLIC_ is visible in the browser bundle. The webhook is only ever called from the server (`app/api/lead/route.ts`), so for a private URL set `WEBHOOK_URL` instead; it takes priority.

## 3. Run locally
    npm install
    npm run dev      # http://localhost:3000

## 4. Deploy to Vercel (Free)
Push to GitHub > vercel.com > New Project > import the repo > add the same environment variables > Deploy.

## 5. Make.com / n8n
Create a Custom Webhook (Make) or Webhook node (n8n), paste its URL into the webhook variable. Each lead arrives as:

    { "event": "lead.created", "site": "nexora-ai", "created_at": "...",
      "lead": { "source": "audit|strategy-call|contact", "name": "...", "email": "...", "company": "...",
                "country": "...", "industry": "...", "interest": "...", "message": "...",
                "preferred_date": null, "preferred_time": null, "budget": null, "consent": true } }

## 6. Pricing and payment links
Edit `lib/config.ts`: set `price`, `setupFee`, `ctaUrl` (monthly payment link) and `setupUrl` (one-time setup link) per plan. Contact email, nav, services, industries and workflow demos are there too.
