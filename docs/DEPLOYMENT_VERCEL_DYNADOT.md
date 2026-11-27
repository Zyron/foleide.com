# Deploying foleide.com to Vercel & Configuring DNS at Dynadot

## 1. Push to GitHub (Optional, Recommended for CI/CD)
```bash
cd /Users/zyron/Documents/Codex/foleide.com
git add .
git commit -m "Initial foleide.com portfolio, Foleide AI, and MCP endpoint"
# Create a GitHub repo (e.g., foleide-com) and push:
# git remote add origin git@github.com:<your-user>/foleide-com.git
# git push -u origin main
```

## 2. Deploy to Vercel
**Option A – Vercel CLI (fastest, zero env vars required):**
```bash
cd /Users/zyron/Documents/Codex/foleide.com
vercel login
vercel --prod
```
**Option B – Vercel Dashboard:**
1. Import the GitHub repository in Vercel.
2. Framework preset: **Next.js** (auto-detected).
3. Root Directory: `.`
4. Environment Variables: **None required** for launch (all public data is bundled statically).
5. Click **Deploy**.

## 3. Attach Custom Domain in Vercel
1. In your Vercel project → **Settings → Domains**.
2. Add `foleide.com` (apex domain) and `www.foleide.com` (redirect `www` → `foleide.com` or vice versa).
3. Vercel will display the exact DNS records to configure (standard values below).

## 4. Update DNS at Dynadot
1. Log in to **Dynadot** → **My Domains → Manage Domains → foleide.com → DNS Settings**.
2. Select **Dynadot DNS** (not forwarding/parking).
3. Under **Domain Record (Apex / `@`)**:
   - **Record Type:** `A`
   - **IP Address:** `76.76.21.21` *(or the exact A record IP shown in Vercel Domains)*
4. Under **Subdomain Records (`www`)**:
   - **Subdomain:** `www`
   - **Record Type:** `CNAME`
   - **Target:** `cname.vercel-dns.com` *(or the exact CNAME shown in Vercel Domains)*
5. Save DNS settings.
6. Wait 5–30 minutes for DNS propagation; Vercel automatically provisions Let's Encrypt HTTPS certificates.

## 5. Post-Deploy Verification
```bash
curl -I https://foleide.com
curl -s https://foleide.com/api/mcp | head -c 300
```
Also verify `/ai`, `/projects`, `/cv`, `/chat`, `/sitemap.xml`, and `/robots.txt`.
