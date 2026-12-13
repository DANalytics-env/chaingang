# Chain Gang

A free disc golf scorecard that runs in your phone's browser. No app store, no account, no subscription, and it works with no signal.

Made by [Danalytics](https://danalytics.tech).

## Install on your phone
1. Open the site in Chrome (Android) or Safari (iPhone).
2. Android: tap the menu (⋮) → **Install app** or **Add to Home screen**. iPhone: tap Share → **Add to Home Screen**.
3. Open it once with signal. After that it works offline.

Scores are saved on your phone only. Use **Download backup** now and then, and **Restore backup** on a new phone.

## Files
| File | What it does |
|---|---|
| `index.html` | The whole app: layout, style and logic |
| `manifest.webmanifest` | App name, icon and colors for "Install app" |
| `sw.js` | Service worker: keeps a copy of the app on the phone for offline use. Bump `VERSION` on every change |
| `netlify.toml` | Netlify settings (no build step) |
| `icons/` | Home-screen icons |
| `fonts/` | Montserrat (free, OFL license) for headings and numbers, served from the site so it works offline |
| `aerial/` | USGS aerial tiles (made by the script, public domain) |
| `data/elevation.json` | Elevation profiles for each hole (made by the script) |
| `brand/` | The "Powered by DANalytics" footer lockup, copied from DANalytics-standards |

## Courses
Tap **✎ Course** to edit pars and distances, or pick **+ New course…** in the course list. On each hole you can **Mark tee here** and **Mark basket here** (phone GPS), add a **photo** (shrunk to about 100 KB and kept in the browser's IndexedDB) and **notes**. **Share course** makes a small file a friend can bring in with **Import course**. **Download backup** saves rounds and courses, and photos too if you tick the box.

## Aerial imagery and elevation
Run `scripts/fetch_course_assets.py` once on your Mac (`python3`) or Windows PC (`py`). It downloads public-domain USGS aerial tiles into `aerial/` and USGS elevation profiles into `data/elevation.json`. The app works without them, and they're cached for offline use.

## Course map
Tee and basket spots come from GPS-tagged photos (see the parent folder's `scripts/extract_photo_gps.py`). They live in the `GPS` list near the top of the script in `index.html`. The **📍 Distance** button uses the phone's GPS, which works with no cell signal, to show feet to the selected basket. It needs the installed app or an https:// address.

## Donation link
Set `DONATE_URL` near the top of the script in `index.html`. Empty means no donation ask.
