# No 8 Vault — company website

Static site for No 8 Vault phone repairs, 621 Warrigal Rd, Chadstone VIC.
Hosted free on Render as a Static Site, domain no8vault.com.au.

## Files
- `index.html` — the page (home, services, instant quote, booking, contact)
- `styles.css` — styling
- `app.js` — quote + booking logic (sends customers to WhatsApp)
- `prices.js` — **edit this to set your prices and warranty**
- `render.yaml` — Render deployment config

## Set your prices
Open `prices.js` and replace `null` with a price in AUD, e.g.
`"iPhone 13": { screen: 149, battery: 79, backGlass: 99 }`.
Anything left as `null` shows "message us for today's price".
Also set `NO8_WARRANTY`, e.g. `"6-month warranty on parts and labour"`.

## Deploy on Render (free)
1. Push this folder to a GitHub repository (e.g. `no8vault-website`).
2. Render Dashboard → **New** → **Static Site** → connect the GitHub repo.
3. Build command: leave empty. Publish directory: `.` (or the folder containing `index.html`).
4. Create the site. It gets a `*.onrender.com` address first — check it looks right.
5. In the Static Site → **Settings** → **Custom Domains**, add `no8vault.com.au` and `www.no8vault.com.au`.
6. Render shows the DNS records to add. In VentraIP VIPcontrol → domain → DNS,
   add those records exactly as Render shows them.
7. Wait for DNS to verify (minutes to a few hours). Render issues free HTTPS automatically.

## Updating the site
Edit the files, push to GitHub, Render redeploys automatically.
Business hours, address and phone are in `index.html` (search for "621 Warrigal").
