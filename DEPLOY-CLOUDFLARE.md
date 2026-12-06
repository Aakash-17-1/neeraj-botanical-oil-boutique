# Connecting this store to Cloudflare (free)

This store builds into a single Cloudflare Worker, and `wrangler.jsonc` in this
folder already tells Cloudflare how to run it. Nothing in the app needs
rewriting.

## 1. Put the store on Cloudflare

1. Go to <https://dash.cloudflare.com> and sign in (or create a free account).
2. Open **Workers & Pages** → **Create application** → **Import from Git**.
3. Pick the repository Lovable synced for this project.
4. Build settings:
   - **Framework preset**: None (or "Vite")
   - **Build command**: `npm run build`
   - **Build output directory**: leave blank — `wrangler.jsonc` points at it
5. Press **Deploy** and wait about two minutes.

Cloudflare gives you a temporary address ending in `.workers.dev`.

## 2. Give the Worker its two backend settings

The storefront itself already knows where the backend lives, but the order
number feature reads these two at run time, so the site cannot hand out order
numbers without them.

Open **Workers & Pages** → your worker → **Settings** → **Variables and
secrets** → **Edit**, and add:

| Name | Value |
| --- | --- |
| `SUPABASE_URL` | copy from the `.env` file in this repository, the line without `VITE_` in front |
| `SUPABASE_PUBLISHABLE_KEY` | copy from the `.env` file in this repository, the line without `VITE_` in front |

Save. The change applies straight away.

## 3. Test before your domain points here

On the `.workers.dev` address, add a bottle to the cart, fill the checkout
details and press the pay button. You should see:

- a real order number (0001, 0002, …), not an error about order numbering,
- the UPI app button or QR with the right amount,
- the "I have paid" screen that opens WhatsApp with your order details.

## 4. Put your own domain on it

1. In the worker's page, open **Settings** → **Domains and routes** → **Add** →
   **Custom domain**.
2. Type your domain. If the domain's nameservers already sit with Cloudflare,
   it connects in one click. Otherwise Cloudflare shows the DNS records to add
   at the company where you bought the domain.
3. HTTPS is issued automatically.

## Notes

- Free plan: unlimited bandwidth, and the Worker's code runs stop after
  100,000 requests a day — far past what this store needs.
- Cloudflare bars collecting card payment details on free services. This store
  takes UPI in the customer's own app and proof on WhatsApp, so nothing on the
  site collects card data.
- Every later change: sync from Lovable to GitHub, and Cloudflare rebuilds on
  its own.
