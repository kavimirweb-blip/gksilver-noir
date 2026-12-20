# GKSilver, design B: Noir

Second layout for the same store. Same shop, checkout, admin and catalogue as design A (folder `gksilver`); different look and homepage.

- Look: near-black graphite, warm silver-white type, one champagne accent, hairlines only. Cormorant Garamond Light + Jost.
- Navigation: "Menu" opens a full-screen overlay (no mega menus). Logo centred.
- Homepage: split hero, one-line statement, typographic category index (the photo follows the pointer), three full-screen single-piece spotlights, full-bleed film, one-row selected rail, gift note, promise row, newsletter.
- Files: `assets/noir.css` (skin, loaded after gk.css) and `assets/noir.js` (new home route). Everything else is shared with design A.
- Data prefix is `gkb1_`, so B and A never share browser data, even on the same web address.
- Admin: `/admin/`, admin@gksilver.demo / demo123 (demo only).
- Run: `python3 -m http.server 8000` in this folder.
- Same limits as A: sample catalogue, stock photos and videos, simulated payment.
