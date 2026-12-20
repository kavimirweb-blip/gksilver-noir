/* GKSilver: shared data layer for the storefront and the admin panel.
   Everything is stored in localStorage (prefix "gkb1_"), so an order placed on the shop shows up in /admin/ on the same origin.
   DEMO DATA: product names, descriptions and prices are sample catalogue values written for this demo. Photographs are licensed
   stock (Unsplash licence). Nothing here is a claim about silver purity, hallmarking, certification or allergy safety:
   those fields (`purity`, `weight`) stay null until the shop confirms them for each piece.
   To replace the sample stock: edit PRODUCTS below, or import JSON from Admin > Products > Import (format in inventory-sample.json). */
(function () {
  const PFX = 'gkb1_';
  const read = (k, d) => { try { const v = localStorage.getItem(PFX + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) {} };

  /* ---------- categories & collections ---------- */
  const CATS = [
    { k: 'earrings', n: 'Earrings', img: 0, blurb: 'Studs, hoops and drops, from a quiet everyday pair to a statement.' },
    { k: 'rings', n: 'Rings', img: 9, blurb: 'Fine bands, stacks and one-of-a-kind statements.' },
    { k: 'bracelets', n: 'Bracelets', img: 22, blurb: 'Chains, charms and tennis lines that catch the light on the wrist.' },
    { k: 'necklaces', n: 'Necklaces', img: 34, blurb: 'Delicate lines and layered pieces, made to sit close.' },
    { k: 'pendants', n: 'Pendants', img: 40, blurb: 'Small symbols and stones on a fine chain.' },
    { k: 'chains', n: 'Chains', img: 35, blurb: 'Cable, paperclip, box and curb. The quiet foundation of every stack.' },
    { k: 'anklets', n: 'Anklets', img: 26, blurb: 'Traditional payal and delicate chains for the ankle.' },
    { k: 'bangles', n: 'Bangles', img: 85, blurb: 'Oxidised and textured bangles with a sense of heritage.' },
    { k: 'sets', n: 'Jewellery Sets', img: 38, blurb: 'Matching necklace and earring sets for occasions that matter.' },
    { k: 'men', n: "Men's Jewellery", img: 88, blurb: 'Chains, rings and bracelets with weight and restraint.' }
  ];
  const COLLECTIONS = [
    { slug: 'all', n: 'All Jewellery', blurb: 'Every piece in the GKSilver collection.', img: 13 },
    { slug: 'new-arrivals', n: 'New Arrivals', blurb: 'The newest additions, still warm from the studio.', img: 9 },
    { slug: 'bestsellers', n: 'Bestsellers', blurb: 'The pieces our customers return to again and again.', img: 22 },
    { slug: 'earrings', n: 'Earrings', cat: 'earrings', img: 0 },
    { slug: 'rings', n: 'Rings', cat: 'rings', img: 14 },
    { slug: 'bracelets', n: 'Bracelets', cat: 'bracelets', img: 31 },
    { slug: 'necklaces', n: 'Necklaces', cat: 'necklaces', img: 34 },
    { slug: 'pendants', n: 'Pendants', cat: 'pendants', img: 40 },
    { slug: 'chains', n: 'Chains', cat: 'chains', img: 59 },
    { slug: 'anklets', n: 'Anklets', cat: 'anklets', img: 26 },
    { slug: 'bangles', n: 'Bangles', cat: 'bangles', img: 85 },
    { slug: 'jewellery-sets', n: 'Jewellery Sets', cat: 'sets', img: 38 },
    { slug: 'mens-jewellery', n: "Men's Jewellery", gender: 'men', img: 88, blurb: 'Chains, rings and bracelets with weight and restraint.' },
    { slug: 'gifts', n: 'Gifts', blurb: 'Pieces chosen to be given. Add a message and gift wrap at checkout.', img: 78 }
  ];
  CATS.forEach(c => { const col = COLLECTIONS.find(x => x.cat === c.k); if (col) col.blurb = c.blurb; });

  const RING_SIZES = ['12', '14', '16', '18', '20'];
  const CHAIN_SIZES = ['16 in', '18 in', '20 in', '24 in'];
  const NECK_SIZES = ['16 in', '18 in', '20 in'];
  const BRACE_SIZES = ['Small', 'Medium', 'Large'];

  /* P(name, cat, sub, price, imgs, gender, style, finish, colour, flags, desc, sizes)  flags: b bestseller, n new, f featured, g giftable */
  let _id = 0;
  const P = (name, cat, sub, price, imgs, gender, style, finish, colour, flags, desc, sizes) => ({
    id: ++_id, slug: name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), sku: 'GK-' + String(_id).padStart(3, '0'),
    name, desc, cat, sub, price, compareAtPrice: null, imgs, video: null,
    material: null, purity: null, weight: null, dimensions: null, sizes: sizes || null, variants: null,
    stock: null, gender, style, finish, colour, tags: [cat, sub.toLowerCase(), style.toLowerCase(), finish.toLowerCase(), gender === 'men' ? 'men' : 'women'],
    featured: flags.includes('f'), bestseller: flags.includes('b'), newArrival: flags.includes('n'), giftable: flags.includes('g'),
    published: true, createdAt: 0, demo: true
  });
  const PRODUCTS0 = [
    P('Halo Stud Earrings', 'earrings', 'Stud', 1799, [68, 69], 'women', 'Everyday', 'Stone set', 'Silver + Clear stones', 'bfg', 'A ring of tiny stones around a quiet centre. Small enough for every day, bright enough to be noticed.'),
    P('Solitaire Stud Earrings', 'earrings', 'Stud', 1299, [63, 65], 'women', 'Minimal', 'Stone set', 'Silver + Clear stones', 'ng', 'One stone, set low and close. An understated statement for the first hole or the third.'),
    P('Everyday Hoop Earrings', 'earrings', 'Hoop', 1499, [1, 0], 'women', 'Everyday', 'Polished', 'Silver', 'bfg', 'A clean polished hoop that goes from morning to midnight without asking for attention.'),
    P('Twisted Rope Hoops', 'earrings', 'Hoop', 1899, [7, 0], 'women', 'Statement', 'Textured', 'Silver', 'nf', 'A twist of rope in light-catching silver. Texture does the talking.'),
    P('Ribbon Drop Earrings', 'earrings', 'Statement', 3499, [2, 61], 'women', 'Statement', 'Polished', 'Silver + Amber', 'n', 'A folded ribbon of silver holding a single warm stone. Sculptural, and a little bit daring.'),
    P('Laurel Leaf Earrings', 'earrings', 'Drop', 2799, [61, 66], 'women', 'Statement', 'Stone set', 'Silver + Clear stones', 'bg', 'A wreath of tiny leaves that moves when you do. Made for evenings and for celebrations.'),
    P('Rosette Jhumka Earrings', 'earrings', 'Traditional', 2299, [64, 67], 'women', 'Traditional', 'Oxidised', 'Oxidised', 'fg', 'Round, patterned and oxidised for depth. A traditional shape with a contemporary calm.'),
    P('Antique Floral Drops', 'earrings', 'Traditional', 2599, [67, 64], 'women', 'Traditional', 'Oxidised', 'Oxidised', '', 'Floral filigree with an antique finish. A piece to wear with silk and with denim.'),
    P('Pavé Crossover Ring', 'rings', 'Minimal', 1999, [8, 16], 'women', 'Minimal', 'Stone set', 'Silver + Clear stones', 'bg', 'Two bands that cross, one lined with small stones. Slim enough to stack, strong enough to stand alone.', RING_SIZES),
    P('Fine V Ring', 'rings', 'Minimal', 899, [9, 15], 'women', 'Minimal', 'Polished', 'Silver', 'nfg', 'A whisper of a ring that points to the fingertip. Wear one, or a few.', RING_SIZES),
    P('Carnelian Dome Ring', 'rings', 'Stone', 2199, [10, 15], 'women', 'Statement', 'Stone set', 'Silver + Orange', '', 'A glossy dome of warm orange in a plain silver setting. Small in size, large in colour.', RING_SIZES),
    P('Bloom Cluster Ring', 'rings', 'Statement', 3299, [12, 8], 'women', 'Statement', 'Stone set', 'Silver + Clear stones', 'f', 'A cluster of stones opening like petals across a pavé band. The ring you wear when you want to be remembered.', RING_SIZES),
    P('Mini Stack Rings, Set of Five', 'rings', 'Stackable', 2499, [15, 14], 'women', 'Everyday', 'Polished', 'Silver', 'bg', 'Five slim rings to wear together or apart. Hearts, dots and plain bands in one small set.', RING_SIZES),
    P('Beaded Band Rings', 'rings', 'Stackable', 2299, [14, 15], 'women', 'Everyday', 'Textured', 'Silver + Teal', '', 'Beaded and braided bands with a teal accent. Built for stacking.', RING_SIZES),
    P('Solitaire Stack Ring', 'rings', 'Adjustable', 1799, [16, 8], 'women', 'Minimal', 'Stone set', 'Silver + Clear stones', 'n', 'A single stone above a fine band. Wear it alone or with a stack.', RING_SIZES),
    P("Onyx Signet Ring", 'rings', "Men's", 3999, [88, 89], 'men', 'Statement', 'Oxidised', 'Oxidised + Black', 'fg', 'A broad black oval framed by engraved silver. Confident, with a little weight to it.', RING_SIZES),
    P('Heart Charm Bracelet', 'bracelets', 'Charm', 1599, [21, 24], 'women', 'Everyday', 'Stone set', 'Silver + Teal', 'bg', 'A fine chain with a pale teal heart. Soft, sentimental and easy to give.', BRACE_SIZES),
    P('Rose Heart Link Bracelet', 'bracelets', 'Chain', 1799, [27, 28], 'women', 'Everyday', 'Stone set', 'Silver + Pink', 'g', 'Open hearts and rose-toned stones along a delicate chain.', BRACE_SIZES),
    P('Turquoise Drop Bracelet', 'bracelets', 'Chain', 1999, [29, 28], 'women', 'Everyday', 'Stone set', 'Silver + Teal', 'n', 'Little drops of turquoise that swing as you move.', BRACE_SIZES),
    P('Serpent Tennis Bracelet', 'bracelets', 'Tennis', 6999, [23, 22], 'women', 'Statement', 'Stone set', 'Silver + Clear stones', 'bf', 'Scale after scale of stone-set silver, coiling around the wrist. The centrepiece of the collection.', BRACE_SIZES),
    P('Fine Tennis Bracelet', 'bracelets', 'Tennis', 4499, [22, 23], 'women', 'Minimal', 'Stone set', 'Silver + Clear stones', 'ng', 'A single line of stones that shimmer with every movement of the hand.', BRACE_SIZES),
    P('Layered Chain Bracelets', 'bracelets', 'Chain', 2799, [31, 33], 'women', 'Everyday', 'Polished', 'Silver', '', 'Three fine bracelets to wear together. Layered, never loud.', BRACE_SIZES),
    P('Link Cuff Bracelet', 'bracelets', 'Cuff', 3299, [33, 31], 'unisex', 'Statement', 'Polished', 'Silver', '', 'Open links with a patterned centre. A cuff that works on any wrist.', BRACE_SIZES),
    P('Snake Chain Bracelet Pair', 'bracelets', 'Chain', 2899, [80, 81], 'women', 'Statement', 'Textured', 'Silver', 'n', 'A pair of flat snake chains that ripple like liquid silver.', BRACE_SIZES),
    P("Men's Chain Bracelet", 'bracelets', "Men's", 2499, [86, 87], 'men', 'Everyday', 'Polished', 'Silver', 'g', 'A clean-lined chain bracelet with an easy, understated weight.', BRACE_SIZES),
    P('Oxidised Floral Bangle', 'bangles', 'Bangle', 3499, [85, 26], 'women', 'Traditional', 'Oxidised', 'Oxidised', 'f', 'An oxidised bangle with sculpted flowers. Heritage craft with a modern outline.', ['2.4', '2.6', '2.8']),
    P('Heritage Payal Anklets', 'anklets', 'Traditional', 2999, [26, 85], 'women', 'Traditional', 'Oxidised', 'Oxidised', 'n', 'Traditional payal in a fine, patterned weave. Made to be heard as well as seen.', ['9 in', '10 in', '11 in']),
    P('Teal Drop Necklace', 'necklaces', 'Minimal', 2799, [34, 36], 'women', 'Minimal', 'Stone set', 'Silver + Teal', 'bg', 'Tiny teal drops spaced along a fine chain. Light as a thought.', NECK_SIZES),
    P('Heart Charm Necklace', 'necklaces', 'Minimal', 1899, [36, 41], 'women', 'Everyday', 'Polished', 'Silver', 'bg', 'Polished hearts on a delicate chain. A small sentiment worn close.', NECK_SIZES),
    P('Tree of Life Necklace', 'necklaces', 'Pendant', 2199, [37, 44], 'women', 'Everyday', 'Textured', 'Silver', 'fg', 'A tree in openwork silver, roots and branches in a circle. A symbol worth giving.', NECK_SIZES),
    P('Bar Pendant Necklace', 'necklaces', 'Minimal', 1699, [42, 44], 'unisex', 'Minimal', 'Polished', 'Silver', 'ng', 'A slim polished bar on a fine chain. Simple, balanced and endlessly wearable.', NECK_SIZES),
    P('Layered Pendant Necklace', 'necklaces', 'Layered', 3299, [49, 50], 'women', 'Everyday', 'Polished', 'Silver', '', 'Two chains and a pendant, pre-layered so you never have to think about it.', NECK_SIZES),
    P('Emerald Collar Set', 'sets', 'Necklace set', 8999, [38, 34], 'women', 'Traditional', 'Stone set', 'Silver + Green', 'f', 'A stone-set collar with green drops and matching earrings. For weddings and for the evenings you remember.'),
    P('Halo Cushion Pendant', 'pendants', 'Stone', 2499, [40, 45], 'women', 'Everyday', 'Stone set', 'Silver + Clear stones', 'bfg', 'A cushion of stones in a halo setting, on a fine box chain.'),
    P('Open Heart Pendant', 'pendants', 'Heart', 1599, [41, 36], 'women', 'Minimal', 'Stone set', 'Silver', 'g', 'A heart drawn in one line and set with stones. Quiet romance.'),
    P('Pearl Orbit Pendant', 'pendants', 'Stone', 2699, [46, 53], 'women', 'Minimal', 'Stone set', 'Silver + Pearl', 'n', 'A pearl circled by a fine ring of silver, like a small planet.'),
    P('Amethyst Octagon Pendant', 'pendants', 'Stone', 4299, [54, 52], 'women', 'Statement', 'Stone set', 'Silver + Violet', 'f', 'A faceted violet stone in an octagonal frame. A jewel for the neckline.'),
    P('Sun Pendant', 'pendants', 'Geometric', 1999, [50, 53], 'unisex', 'Everyday', 'Textured', 'Silver', '', 'Radiating rays in textured silver. Wear it for warmth.'),
    P('Temple Oxidised Pendant', 'pendants', 'Traditional', 2999, [39, 46], 'women', 'Traditional', 'Oxidised', 'Oxidised', '', 'An oxidised temple-style pendant with a fringe of tiny beads.'),
    P('Engraved Heart Tag Set', 'pendants', 'Heart', 2299, [56, 41], 'unisex', 'Minimal', 'Polished', 'Silver', 'ng', 'A heart pendant and a matching tag for a name or a date. Made for two.'),
    P('Cable Chain', 'chains', 'Cable', 2599, [35, 60], 'unisex', 'Everyday', 'Polished', 'Silver', 'bg', 'A bold cable chain with a smooth, polished finish.', CHAIN_SIZES),
    P('Paperclip Chain', 'chains', 'Paperclip', 2899, [59, 57], 'women', 'Statement', 'Polished', 'Silver', 'n', 'Elongated links in a clean, graphic line. Wear alone or with a pendant.', CHAIN_SIZES),
    P('Fine Rolo Chain', 'chains', 'Fine', 1499, [57, 44], 'women', 'Minimal', 'Polished', 'Silver', '', 'A fine rolo chain with a gentle shimmer. The base of every layered look.', CHAIN_SIZES),
    P('Heavy Box Chain', 'chains', 'Box', 3999, [60, 35], 'unisex', 'Statement', 'Textured', 'Silver', '', 'Square links with real heft and a textured surface.', CHAIN_SIZES),
    P("Men's Curb Chain", 'chains', "Men's", 3499, [90, 87], 'men', 'Everyday', 'Polished', 'Silver', 'bg', 'A flat curb chain that sits flush against the collarbone.', CHAIN_SIZES),
    P("Men's Medallion Chain", 'chains', "Men's", 4499, [89, 87], 'men', 'Statement', 'Oxidised', 'Silver', 'g', 'A chain with an engraved medallion. Understated weight, old-world detail.', CHAIN_SIZES)
  ];
  const STOCK_PLAN = { 5: 0, 12: 2, 24: 3, 33: 1, 41: 0 };    // a few low or sold-out pieces to show the states
  PRODUCTS0.forEach((p, i) => {
    p.stock = p.id in STOCK_PLAN ? STOCK_PLAN[p.id] : 6 + ((p.id * 7) % 19);
    p.createdAt = Date.now() - ((p.newArrival ? 3 : 20) + (p.id * 3) % 60) * 864e5;
  });

  /* ---------- settings, coupons ---------- */
  const SETTINGS0 = {
    name: 'GKSilver', tagline: 'Elegance, in Every Reflection.',
    email: null, phone: null, address: null, gst: null, instagram: 'gksilver',
    contactNote: 'Contact details, GST number and registered address to be added by the shop before launch.',
    ship: { standard: 99, freeAbove: 2999, express: 199, note: 'Demo delivery rates, to be confirmed by the shop.' },
    giftWrap: [
      { id: 'standard', name: 'Standard packaging', fee: 0, note: 'Plain GKSilver box' },
      { id: 'signature', name: 'Signature gift wrap', fee: 199, note: 'Ivory box, ribbon and card (demo fee)' }
    ],
    giftMsgMax: 200,
    announcements: ['A little something extraordinary. Discover GKSilver.', 'Add a message and gift wrap at checkout.', 'Sample catalogue: prices and delivery rates are demo values.'],
    benefits: [
      { t: 'Thoughtfully curated', d: 'Pieces chosen for balance, finish and how they wear.' },
      { t: 'Elegant packaging', d: 'Every order arrives ready to be opened.' },
      { t: 'Secure shopping', d: 'Payment gateway to be connected before launch.' },
      { t: 'Customer assistance', d: 'Questions answered by a person, not a script.' }
    ],
    payments: { upi: true, card: true, netbanking: true },
    adminUser: 'admin@gksilver.demo', adminPass: 'demo123'
  };
  const COUPONS0 = [
    { code: 'WELCOME10', type: 'percent', value: 10, min: 1999, active: true, note: '10% off orders from Rs 1,999 (demo)' },
    { code: 'GIFT200', type: 'flat', value: 200, min: 2999, active: true, note: 'Rs 200 off orders from Rs 2,999 (demo)' }
  ];
  const STATUSES = ['New', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];

  /* ---------- demo orders (seeded, stable) ---------- */
  function rng(seed) { return () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; }
  const FIRST = ['Aanya', 'Ishita', 'Meera', 'Tanya', 'Riya', 'Simran', 'Kritika', 'Naina', 'Prisha', 'Avni', 'Sara', 'Diya', 'Kiara', 'Mahi', 'Rohan', 'Kabir', 'Arjun', 'Vihaan', 'Dev', 'Ira'];
  const LAST = ['Kapoor', 'Malhotra', 'Sethi', 'Arora', 'Chawla', 'Bedi', 'Anand', 'Khanna', 'Bansal', 'Gupta', 'Mehra', 'Oberoi', 'Sood', 'Luthra', 'Verma', 'Sharma', 'Rao', 'Nair'];
  const CITY = [['New Delhi', 'Delhi', '110017'], ['Gurugram', 'Haryana', '122001'], ['Mumbai', 'Maharashtra', '400050'], ['Bengaluru', 'Karnataka', '560034'], ['Jaipur', 'Rajasthan', '302001'], ['Pune', 'Maharashtra', '411001'], ['Hyderabad', 'Telangana', '500034'], ['Chandigarh', 'Chandigarh', '160017']];
  function seedOrders(products) {
    const r = rng(20261221), now = Date.now(), D = 864e5, out = [];
    let n = 1001;
    for (let i = 0; i < 44; i++) {
      const age = Math.floor(Math.pow(r(), 1.1) * 30), ts = now - age * D - Math.floor(r() * D * .8);
      const nm = FIRST[Math.floor(r() * FIRST.length)] + ' ' + LAST[Math.floor(r() * LAST.length)], c = CITY[Math.floor(r() * CITY.length)];
      const items = [], k = 1 + (r() < .25 ? 1 : 0);
      for (let j = 0; j < k; j++) {
        const p = products[Math.floor(r() * products.length)];
        if (items.some(x => x.pid === p.id)) continue;
        items.push({ pid: p.id, name: p.name, size: p.sizes ? p.sizes[Math.floor(r() * p.sizes.length)] : null, qty: 1, price: p.price, img: p.imgs[0] });
      }
      const sub = items.reduce((a, b) => a + b.price * b.qty, 0);
      const isGift = r() < .3, wrap = isGift && r() < .6;
      const ship = sub >= 2999 ? 0 : 99, wrapFee = wrap ? 199 : 0, disc = r() < .15 && sub >= 1999 ? Math.round(sub * .1) : 0;
      const age2 = (now - ts) / D;
      const status = age2 > 9 ? (r() < .06 ? 'Cancelled' : 'Delivered') : age2 > 5 ? 'Shipped' : age2 > 2 ? (r() < .5 ? 'Packed' : 'Confirmed') : 'New';
      const o = {
        id: 'GK-' + (n++), ts, status, customer: { name: nm, phone: '98' + String(10000000 + Math.floor(r() * 89999999)), email: nm.split(' ')[0].toLowerCase() + '@example.com' },
        ship: { name: nm, phone: '', line1: (10 + Math.floor(r() * 80)) + ', Sample Street', line2: '', city: c[0], state: c[1], pin: c[2], country: 'India' },
        items, sub, disc, coupon: disc ? 'WELCOME10' : '', shipMethod: 'Standard', shipFee: ship, wrapFee, total: sub - disc + ship + wrapFee,
        payment: { method: ['UPI', 'Card', 'Netbanking'][Math.floor(r() * 3)], status: 'Demo payment' }, gift: null, demo: true
      };
      if (isGift) {
        const rn = FIRST[Math.floor(r() * FIRST.length)] + ' ' + LAST[Math.floor(r() * LAST.length)], c2 = CITY[Math.floor(r() * CITY.length)];
        o.gift = {
          recipient: { name: rn, phone: '97' + String(10000000 + Math.floor(r() * 89999999)), email: '' },
          message: ['Happy birthday. May this year shine.', 'For our anniversary. Here is to many more.', 'Congratulations, you earned this.', 'Thinking of you, always.'][Math.floor(r() * 4)],
          sender: nm.split(' ')[0], wrap: wrap ? { id: 'signature', name: 'Signature gift wrap', fee: 199 } : { id: 'standard', name: 'Standard packaging', fee: 0 },
          hidePrice: r() < .6, date: ''
        };
        o.ship = { name: rn, phone: o.gift.recipient.phone, line1: (5 + Math.floor(r() * 90)) + ', Sample Colony', line2: '', city: c2[0], state: c2[1], pin: c2[2], country: 'India' };
      }
      out.push(o);
    }
    return out.sort((a, b) => b.ts - a.ts);
  }

  /* ---------- state ---------- */
  const SEED_V = 'v3';
  if (read('seeded', '') !== SEED_V) {
    write('products', PRODUCTS0); write('coupons', COUPONS0); write('settings', SETTINGS0);
    write('orders', seedOrders(PRODUCTS0)); write('seeded', SEED_V);
  }
  const GK = {
    CATS, COLLECTIONS, STATUSES, RING_SIZES,
    products: () => read('products', PRODUCTS0),
    saveProducts: v => write('products', v),
    product: slug => GK.products().find(p => p.slug === slug),
    productById: id => GK.products().find(p => p.id === +id),
    settings: () => Object.assign({}, SETTINGS0, read('settings', {})),
    saveSettings: v => write('settings', v),
    coupons: () => read('coupons', COUPONS0), saveCoupons: v => write('coupons', v),
    orders: () => read('orders', []), saveOrders: v => write('orders', v),
    reset: () => { Object.keys(localStorage).filter(k => k.startsWith(PFX)).forEach(k => localStorage.removeItem(k)); location.reload(); },
    img: (i, t) => typeof i === 'string' ? i : 'img/' + (t ? 't' : 'p') + '/' + i + '.jpg',
    money: n => '₹' + new Intl.NumberFormat('en-IN').format(Math.round(n)),
    /* cart / wishlist / recent / user */
    cart: () => read('cart', []), saveCart: v => write('cart', v),
    wish: () => read('wish', []), saveWish: v => write('wish', v),
    recent: () => read('recent', []), saveRecent: v => write('recent', v),
    searches: () => read('searches', []), saveSearches: v => write('searches', v),
    user: () => read('user', null), saveUser: v => write('user', v),
    accounts: () => read('accounts', []), saveAccounts: v => write('accounts', v),
    addresses: () => read('addresses', []), saveAddresses: v => write('addresses', v),
    draft: () => read('draft', {}), saveDraft: v => write('draft', v),
    lines() {
      const ps = GK.products();
      return GK.cart().map(c => { const p = ps.find(x => x.id === c.pid); return p ? { key: c.pid + '|' + (c.size || ''), p, size: c.size || null, qty: c.qty } : null; }).filter(Boolean);
    },
    totals(opt) {
      opt = opt || {}; const s = GK.settings(), ls = GK.lines();
      const sub = ls.reduce((a, l) => a + l.p.price * l.qty, 0);
      let disc = 0, cp = null;
      if (opt.coupon) { cp = GK.coupons().find(c => c.active && c.code === opt.coupon.toUpperCase()); if (cp && sub >= cp.min) disc = cp.type === 'percent' ? Math.round(sub * cp.value / 100) : cp.value; else cp = null; }
      const method = opt.shipMethod || 'standard';
      const shipFee = !ls.length ? 0 : method === 'express' ? s.ship.express : (sub - disc >= s.ship.freeAbove ? 0 : s.ship.standard);
      const wrapFee = opt.wrapFee || 0;
      return { sub, disc, coupon: cp ? cp.code : '', shipFee, wrapFee, total: sub - disc + shipFee + wrapFee, count: ls.reduce((a, l) => a + l.qty, 0) };
    },
    nextOrderId() { const os = GK.orders(); return 'GK-' + (Math.max(1000, ...os.map(o => +String(o.id).replace('GK-', '') || 0)) + 1); }
  };
  window.GK = GK;
})();
