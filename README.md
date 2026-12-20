# GKSilver demo store

Static storefront + admin panel. No build step. Data is kept in the browser (localStorage), so orders placed on the shop appear in /admin/ on the same address. It is a demo: payment is simulated, accounts are local, product data is sample data.

Run locally: `python3 -m http.server 8000` in this folder, then open http://localhost:8000/ (shop) and http://localhost:8000/admin/ (admin: admin@gksilver.demo / demo123).

Files
- `index.html`, `assets/gk.css`, `assets/data.js` (catalogue, settings, cart/order logic), `assets/app.js` (home, collections, product, search, wishlist), `assets/checkout.js` (checkout, gift, order, account, policy pages)
- `admin/` dashboard, orders, gift orders (with print packing slip), products (add, edit, photo upload, JSON import/export), coupons, settings
- `img/p` (1300px) and `img/t` (720px thumbnails) licensed stock photos; `media/` videos + posters; `inventory-sample.json` import format

Replace the sample stock: Admin > Products > Add product / Import JSON (see inventory-sample.json), or edit PRODUCTS in assets/data.js and bump SEED_V so browsers reseed.

To confirm with the shop before launch (shown as placeholders on the site): legal name, GST, address, contact details, policies (returns, refunds, shipping, cancellation, grievance officer), delivery rates and times, gift-wrap fee and whether prices can be hidden on packing slips, silver purity/hallmark per product (fields `purity` and `weight` stay empty until verified).
Production integrations still needed: payment gateway (Razorpay) in `placeOrder()` in assets/checkout.js, real database and login instead of localStorage, email/WhatsApp order notifications.
Routes (hash): #/ , #/collections/{all,new-arrivals,bestsellers,earrings,rings,bracelets,necklaces,pendants,chains,anklets,bangles,jewellery-sets,mens-jewellery,gifts}, #/product/<slug>, #/search?q=, #/wishlist, #/checkout, #/order/<id>, #/track, #/account, #/pages/<story|craft|contact|shipping|returns|refunds|cancellation|privacy|terms|grievance|sizing|faq>
