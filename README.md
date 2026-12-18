# iPhone 18 — unofficial interactive presentation

Run a local server from this folder with `npx serve .`, then open the URL it prints. This keeps relative video and poster paths working.

- `index.html` — markup
- `style.css` — all styles
- `script.js` — languages (EN/UK/RU), comparison table, 3D phones (three.js r128), scroll logic, video handling
- `videos/`, `posters/` — hero and Duo videos (muted, autoplay) and their poster images

### Replace a video or poster

Keep the same filenames so the page can find the files:

- `videos/hero.mp4` and `posters/hero.jpg`
- `videos/duo.mp4` and `posters/duo.jpg`

The Duo video loads when its section approaches the viewport. For videos hosted elsewhere, update the matching paths in `index.html`.

three.js is loaded from cdnjs, the font from Google Fonts. Internet is needed for both.
Fan-made concept, not affiliated with Apple. Check the source and usage rights for any third-party media before publishing.
