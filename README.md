# Bustan Oman (بستان عُمان) — web app

A garden planner for Oman that installs on a phone or computer like an app and works offline.

## Files
- `index.html` — the whole app: a 3-step setup, then four tabs (This month, Plants, My garden, Ask Claude)
- `manifest.webmanifest` — name, colours and icons, so it can be added to the home screen
- `sw.js` — keeps it working without internet
- `icons/` — app icons

## Put it online with GitHub Pages
1. Create a new repository on GitHub, for example `oman-garden`.
2. Upload all the files in this folder (keep the `icons` folder).
3. In the repository go to **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a minute it is live at `https://<your-username>.github.io/oman-garden/`.

## Install it
- **iPhone (Safari):** open the link → Share → **Add to Home Screen**.
- **Android (Chrome):** open the link → menu ⋮ → **Install app** (or Add to Home screen).
- **Computer (Chrome or Edge):** click the install icon at the right of the address bar.

## Notes
- Pictures: 100 plants are shown with old public-domain botanical plates from Wikimedia Commons (Köhler, Thomé, Blanco, Vilmorin-Andrieux, Curtis's Botanical Magazine, Descourtilz and others). Each care card links to its source page. The rest keep a simple drawing.
- Your plants and settings are saved on the device you use.
- **Ask Claude:** inside Claude it answers on the page and can change your plan. In this app it opens Claude in a new tab with your question and garden details filled in (and copied, so you can paste them if needed).
- After you change `index.html`, change `VERSION` in `sw.js` (e.g. `bustan-oman-v8`) so installed copies update.
- To test on your computer, run a small server in this folder (for example `python3 -m http.server`) and open `http://localhost:8000`. Opening the file directly works, but without offline mode.

## Turn it into a phone app later
The app is already built for phones (bottom tab bar, safe areas for the notch and home bar, press-and-hold pictures, works offline).
Two ways to make store apps from it:
- **PWABuilder (easiest, no coding):** go to pwabuilder.com, paste your GitHub Pages link, and download ready packages for Google Play (Android) and the App Store (iOS) and Microsoft Store. Android needs a Google Play developer account; iOS needs an Apple developer account and a Mac to upload.
- **Capacitor (more control):** a free tool that wraps this folder as a real Android/iOS project, so you can add native features later (notifications, camera, home-screen widgets).
Note: the "Ask Claude" button opens Claude in the browser; inside a store app it will open the Claude app or website the same way.

- Map of Oman: drawn from Natural Earth data (public domain). Region borders on the map are simplified growing zones, not official governorate borders.
