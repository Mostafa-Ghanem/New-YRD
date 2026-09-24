# Google Sheets lead capture

All forms (site `/contact`, `/estimate`, and the interior landing page) POST leads to one
Google Apps Script web app that appends a row to a Google Sheet.

## Setup (5 minutes, one time)

1. Create a new Google Sheet, e.g. **YR-D Leads**.
2. **Extensions → Apps Script**. Replace the contents of `Code.gs` with [`Code.gs`](./Code.gs).
   Optionally set `NOTIFY_EMAIL` to get an email per lead.
3. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Authorize, then copy the **Web app URL** (`https://script.google.com/macros/s/…/exec`).
5. Paste the URL in:
   - **Site:** env var `VITE_SHEETS_ENDPOINT` (Cloudflare / `.env`), then rebuild.
   - **Landing page:** `SHEETS_ENDPOINT` constant near the bottom of `index.html`.

The first lead creates the `Leads` tab with headers. UTM parameters, `gclid` and `fbclid`
are captured automatically on the first page view and sent with every lead.

If the endpoint is not configured, forms fall back to email (`mailto:`) / WhatsApp.
