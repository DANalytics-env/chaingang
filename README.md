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

## Donation link
Set `DONATE_URL` near the top of the script in `index.html`. Empty means no donation ask.
