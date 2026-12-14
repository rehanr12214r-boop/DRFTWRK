/* =====================================================================
   DRFTWRK — page controllers (selected by <body data-page="...">)
   ===================================================================== */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = UI.money, esc = UI.esc, img = UI.img;
  const page = document.body.dataset.page;

  /* ------------------------------------------------------------------
     shared card renderer (home + shop + related)
     ------------------------------------------------------------------ */
  function productCard(p, opts = {}) {
    const save = p.was ? p.was - p.price : 0;
    const badge = p.badge || (save ? 'Save Rs.' + save.toLocaleString('en-PK') : null);
    const pills = opts.sizePills
      ? `<div class="quick-sizes mt-2.5">
           ${p.sizes.map(s => `<button class="qsize" data-qsize="${s}" data-pid="${p.id}" aria-label="Add size ${s}">${s}</button>`).join('')}
         </div>`
      : '';
    return `
    <article class="p-card" data-cat="${p.cat}" data-fit="${p.fit}">
      <a class="p-media" href="product.html?id=${p.id}">
        ${badge ? `<span class="p-badge ${p.darkBadge ? 'is-dark' : ''}">${esc(badge)}</span>` : ''}
        <img src="${img(p.images[0], 700)}" data-fallback="${esc(p.title)}" alt="${esc(p.title)}" loading="lazy" />
        <span class="p-quick" data-quick="${p.id}" role="button" tabindex="0" aria-label="Quick view ${esc(p.title)}">${UI.ICONS.eye}</span>
      </a>
      ${opts.sizePills ? pills : `
        <div class="quick-sizes mt-2.5">
          <button class="p-add-inline" data-add="${p.id}">Add to cart</button>
        </div>`}
      <div class="mt-2 flex items-start justify-between gap-2">
        <a href="product.html?id=${p.id}" class="p-title hover:text-flame transition">${esc(p.title)}</a>
        <span class="text-[11px] text-ink/40 uppercase tracking-wide pt-1 shrink-0">${esc(p.fit)}</span>
      </div>
      <p class="p-price"><span class="now">${money(p.price)}</span>${p.was ? `<span class="was">${money(p.was)}</span>` : ''}</p>
    </article>`;
  }
  window.__productCard = productCard;

  function addToCartWithToast(p, size, color, qty = 1) {
    Cart.add(p.id, size, color, qty);
    UI.toast(`${p.title} · ${size} added to cart`);
  }

  /* delegated: quick-size pills + inline add on any grid */
  document.addEventListener('click', (e) => {
    const q = e.target.closest('[data-qsize]');
    if (q) {
      const p = STORE.byId(q.dataset.pid);
      if (!p) return;
      q.parentElement.querySelectorAll('.qsize').forEach(b => b.classList.remove('is-active'));
      q.classList.add('is-active');
      addToCartWithToast(p, q.dataset.qsize, p.colors[0].name);
      return;
    }
    const a = e.target.closest('[data-add]');
    if (a) {
      const p = STORE.byId(a.dataset.add);
      if (p) addToCartWithToast(p, p.sizes.includes('M') ? 'M' : p.sizes[0], p.colors[0].name);
    }
  });

  /* ================================================================== HOME */
  function initHome() {
    const grid = $('#featured-grid');
    const tabs = $$('.tab');
    const render = (cat) => {
      const list = STORE.PRODUCTS.filter(p => p.featured || cat !== 'all')
        .filter(p => cat === 'all' ? p.featured : p.cat === cat);
      grid.innerHTML = list.length
        ? list.map(p => productCard(p)).join('')
        : `<p class="col-span-full text-center text-ink/50 py-10">Nothing in this category yet — check back at the next drop.</p>`;
      UI.armImageFallbacks(grid);
    };
    tabs.forEach(t => t.addEventListener('click', () => {
      tabs.forEach(x => { x.classList.remove('is-active'); x.setAttribute('aria-selected', 'false'); });
      t.classList.add('is-active');
      t.setAttribute('aria-selected', 'true');
      render(t.dataset.cat);
    }));
    render('all');

    /* rotating brand statements */
    const STATEMENTS = [
      { text: 'Keeping streetwear accessible to everyone', icon:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3 2.5 20h19L12 3Z" stroke-linejoin="round"/><path d="M12 9.5v4.5M12 17h.01" stroke-linecap="round"/></svg>' },
      { text: 'Designed with no gender rules', icon:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.2 6-5.5-3-5.5 3 1.2-6L3.2 9.4l6.1-.8L12 3Z" stroke-linejoin="round"/></svg>' },
      { text: 'Crafted in limited studio runs', icon:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5" stroke-linejoin="round"/></svg>' }
    ];
    let si = 0;
    const stText = $('#statement-text'), stIcon = $('#statement-icon'), stDots = $('#statement-dots');
    if (stText && stIcon && stDots) {
      stDots.innerHTML = STATEMENTS.map((_, i) =>
        `<button class="w-2 h-2 rounded-full transition" data-st="${i}" aria-label="Statement ${i + 1}"></button>`).join('');
      const show = (i) => {
        si = (i + STATEMENTS.length) % STATEMENTS.length;
        stText.style.opacity = 0; stIcon.style.opacity = 0;
        setTimeout(() => {
          stText.textContent = STATEMENTS[si].text;
          stIcon.innerHTML = STATEMENTS[si].icon;
          stText.style.opacity = 1; stIcon.style.opacity = 1;
          stDots.querySelectorAll('button').forEach((d, di) =>
            d.className = `w-2 h-2 rounded-full transition ${di === si ? 'bg-ink' : 'bg-ink/20'}`);
        }, 200);
      };
      stText.style.transition = stIcon.style.transition = 'opacity .25s ease';
      stDots.querySelectorAll('button').forEach(d => d.addEventListener('click', () => show(+d.dataset.st)));
      show(0);
      setInterval(() => show(si + 1), 4500);
    }

    /* marquee: duplicate track for a seamless loop */
    $$('.marquee-track').forEach(t => { t.innerHTML += t.innerHTML; });
  }

  /* ================================================================== SHOP */
  function initShop() {
    const params = new URLSearchParams(location.search);
    let cat = params.get('cat') || 'all';
    let fit = 'all';
    let q = (params.get('q') || '').trim().toLowerCase();
    let sort = 'featured';

    const grid = $('#shop-grid');
    const countEl = $('#shop-count');
    const searchInput = $('#shop-search');
    const sortSelect = $('#shop-sort');
    if (searchInput) searchInput.value = params.get('q') || '';

    const catTabs = $$('.cat-tab');
    const fitTabs = $$('.fit-tab');
    catTabs.forEach(t => t.classList.toggle('is-active', t.dataset.cat === cat));

    function apply() {
      let list = STORE.PRODUCTS.slice();
      if (cat !== 'all') list = list.filter(p => p.cat === cat);
      if (fit !== 'all') list = list.filter(p => p.fit === fit);
      if (q) list = list.filter(p =>
        (p.title + ' ' + p.cat + ' ' + p.fit + ' ' + p.desc).toLowerCase().includes(q));

      if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
      else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
      else if (sort === 'name') list.sort((a, b) => a.title.localeCompare(b.title));
      else list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

      grid.innerHTML = list.length
        ? list.map(p => productCard(p, { sizePills: true })).join('')
        : `<div class="col-span-full text-center py-16">
             <p class="font-display font-semibold text-xl">No matches</p>
             <p class="text-ink/55 mt-2">Try a different search or clear the filters.</p>
             <button id="shop-clear" class="mt-5 rounded-full border-2 border-ink px-6 py-3 text-sm font-semibold hover:bg-ink hover:text-white transition">Clear filters</button>
           </div>`;
      $('#shop-clear')?.addEventListener('click', () => {
        fit = 'all'; cat = 'all'; q = ''; sort = 'featured';
        searchInput.value = ''; sortSelect.value = 'featured';
        catTabs.forEach(t => t.classList.toggle('is-active', t.dataset.cat === 'all'));
        fitTabs.forEach(t => t.classList.toggle('is-active', t.dataset.fit === 'all'));
        apply();
      });
      countEl.textContent = list.length + (list.length === 1 ? ' product' : ' products');
      UI.armImageFallbacks(grid);
    }

    catTabs.forEach(t => t.addEventListener('click', () => {
      catTabs.forEach(x => x.classList.remove('is-active'));
      t.classList.add('is-active'); cat = t.dataset.cat; apply();
    }));
    fitTabs.forEach(t => t.addEventListener('click', () => {
      fitTabs.forEach(x => x.classList.remove('is-active'));
      t.classList.add('is-active'); fit = t.dataset.fit; apply();
    }));
    let t;
    searchInput?.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => { q = searchInput.value.trim().toLowerCase(); apply(); }, 180);
    });
    sortSelect?.addEventListener('change', () => { sort = sortSelect.value; apply(); });
    apply();
  }

  /* =============================================================== PRODUCT */
  function initProduct() {
    const params = new URLSearchParams(location.search);
    const p = STORE.byId(params.get('id'));
    const root = $('#product-root');

    if (!p) {
      root.innerHTML = `
        <div class="text-center py-24">
          <p class="font-display font-semibold text-3xl">Product not found</p>
          <p class="text-ink/55 mt-3">That piece may have sold out or the link is stale.</p>
          <a href="shop.html" class="inline-block mt-6 rounded-full bg-ink text-white px-7 py-3.5 text-sm font-semibold hover:bg-black transition">Back to shop</a>
        </div>`;
      return;
    }

    document.title = `${p.title} — DRFTWRK`;
    const save = p.was ? p.was - p.price : 0;
    let color = p.colors[0].name;
    let size = null;
    let qty = 1;
    let activeImg = 0;

    root.innerHTML = `
      <nav class="text-sm text-ink/50 mb-6" aria-label="Breadcrumb">
        <a href="index.html" class="hover:text-flame">Home</a> /
        <a href="shop.html" class="hover:text-flame">Shop</a> /
        <a href="shop.html?cat=${p.cat}" class="hover:text-flame capitalize">${p.cat}</a> /
        <span class="text-ink">${esc(p.title)}</span>
      </nav>

      <div class="grid lg:grid-cols-2 gap-8 lg:gap-14">
        <!-- gallery -->
        <div>
          <div id="p-main" class="rounded-xl overflow-hidden bg-mist aspect-[4/5]">
            <img src="${img(p.images[0], 1000)}" data-fallback="${esc(p.title)}" alt="${esc(p.title)}" class="w-full h-full object-cover" />
          </div>
          <div class="grid grid-cols-4 gap-3 mt-3">
            ${p.images.concat(p.images.slice(0, 1)).slice(0, 4).map((im, i) => `
              <button class="p-thumb rounded-lg overflow-hidden bg-mist aspect-[4/5] ${i === 0 ? 'is-active' : ''}" data-i="${i}">
                <img src="${img(im, 300)}" data-fallback="${esc(p.title)}" alt="View ${i + 1}" class="w-full h-full object-cover" />
              </button>`).join('')}
          </div>
        </div>

        <!-- info -->
        <div>
          ${p.badge ? `<span class="inline-block rounded-full ${p.darkBadge ? 'bg-ink' : 'bg-sale'} text-white text-[11px] font-semibold px-3 py-1">${esc(p.badge)}</span>` : ''}
          <h1 class="font-display font-semibold text-3xl md:text-4xl mt-3 leading-tight">${esc(p.title)}</h1>
          <p class="mt-3 flex items-baseline gap-3">
            <span class="text-2xl font-medium text-sale">${money(p.price)}</span>
            ${p.was ? `<span class="text-ink/45 line-through">${money(p.was)}</span>
                       <span class="text-xs font-semibold text-white bg-ink rounded-full px-2.5 py-1">SAVE ${money(save)}</span>` : ''}
          </p>
          <p class="mt-5 text-ink/65 leading-relaxed">${esc(p.desc)}</p>

          <!-- color -->
          <p class="text-xs uppercase tracking-widest text-ink/40 mt-7 mb-2">Color — <span id="color-name" class="text-ink normal-case tracking-normal">${esc(color)}</span></p>
          <div class="flex gap-2.5" id="color-pills">
            ${p.colors.map((c, i) => `<button class="swatch ${i === 0 ? 'is-active' : ''}" data-color="${esc(c.name)}" style="background:${c.hex}" aria-label="${esc(c.name)}"></button>`).join('')}
          </div>

          <!-- size -->
          <div class="flex items-center justify-between mt-7 mb-2">
            <p class="text-xs uppercase tracking-widest text-ink/40">Size — <a href="size-guide.html" class="text-ink underline underline-offset-2 normal-case tracking-normal">size guide</a></p>
            <button class="text-xs text-ink/50 underline underline-offset-2" id="fit-note">Fit advice</button>
          </div>
          <div class="flex flex-wrap gap-2" id="size-pills">
            ${p.sizes.map(s => `<button class="size" data-size="${s}">${s}</button>`).join('')}
          </div>
          <p id="size-err" class="hidden mt-2 text-sm text-flame">Pick a size before adding to cart.</p>
          <p id="fit-note-box" class="hidden mt-3 rounded-lg bg-mist p-4 text-sm text-ink/65">
            ${esc(p.fit)} fit — ${p.fit === 'Oversize' ? 'size down for a regular silhouette.' : p.fit === 'Relaxed' ? 'true to size with room to layer.' : 'regular cut, true to size.'}
          </p>

          <!-- qty + add -->
          <div class="flex gap-3 mt-7">
            <div class="ci-qty !h-[52px] !px-1">
              <button id="q-minus" class="!w-11 !h-11 text-base" aria-label="Decrease">−</button>
              <span id="q-val" class="!min-w-8 text-base font-semibold">1</span>
              <button id="q-plus" class="!w-11 !h-11 text-base" aria-label="Increase">+</button>
            </div>
            <button id="p-add" class="flex-1 rounded-full bg-ink text-white py-4 text-sm font-semibold hover:bg-black transition">Add to cart — ${money(p.price)}</button>
          </div>
          <button id="p-buy" class="w-full mt-3 rounded-full border-2 border-ink py-3.5 text-sm font-semibold hover:bg-ink hover:text-white transition">Buy it now</button>

          <!-- specs -->
          <dl class="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 text-sm border-t border-black/10 pt-6">
            <div class="flex justify-between"><dt class="text-ink/50">Fabric weight</dt><dd class="font-medium">${p.gsm ? p.gsm + ' GSM' : esc(p.fabric || '—')}</dd></div>
            <div class="flex justify-between"><dt class="text-ink/50">Fit</dt><dd class="font-medium">${esc(p.fit)}</dd></div>
            <div class="flex justify-between"><dt class="text-ink/50">Fabric</dt><dd class="font-medium">${esc(p.fabric || (p.gsm >= 300 ? 'Heavy fleece' : 'Combed cotton jersey'))}</dd></div>
            <div class="flex justify-between"><dt class="text-ink/50">Care</dt><dd class="font-medium">Cold wash, line dry</dd></div>
            <div class="flex justify-between"><dt class="text-ink/50">Origin</dt><dd class="font-medium">Studio-printed, small batch</dd></div>
            <div class="flex justify-between"><dt class="text-ink/50">SKU</dt><dd class="font-medium">DRFT-${p.id.toUpperCase()}</dd></div>
          </dl>
        </div>
      </div>

      <!-- related -->
      <section class="mt-16">
        <h2 class="font-display font-semibold text-2xl mb-6">You may also like</h2>
        <div id="related-grid" class="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10"></div>
      </section>`;

    /* gallery */
    $$('.p-thumb').forEach(t => t.addEventListener('click', () => {
      activeImg = +t.dataset.i;
      const src = img(p.images[activeImg] || p.images[0], 1000);
      $('#p-main img').src = src;
      $$('.p-thumb').forEach(x => x.classList.toggle('is-active', x === t));
    }));

    /* color + size */
    $('#color-pills').addEventListener('click', (e) => {
      const b = e.target.closest('.swatch'); if (!b) return;
      color = b.dataset.color;
      $('#color-name').textContent = color;
      $$('.swatch').forEach(x => x.classList.toggle('is-active', x === b));
    });
    $('#size-pills').addEventListener('click', (e) => {
      const b = e.target.closest('.size'); if (!b) return;
      size = b.dataset.size;
      $$('#size-pills .size').forEach(x => x.classList.toggle('is-active', x === b));
      $('#size-err').classList.add('hidden');
    });
    $('#fit-note').addEventListener('click', () => $('#fit-note-box').classList.toggle('hidden'));

    /* qty */
    $('#q-minus').addEventListener('click', () => { qty = Math.max(1, qty - 1); $('#q-val').textContent = qty; });
    $('#q-plus').addEventListener('click', () => { qty = Math.min(9, qty + 1); $('#q-val').textContent = qty; });

    /* add */
    function addIt() {
      if (!size) {
        $('#size-err').classList.remove('hidden');
        $('#size-pills').scrollIntoView({ behavior: 'smooth', block: 'center' });
        return false;
      }
      Cart.add(p.id, size, color, qty);
      UI.toast(`${p.title} · ${size} added to cart`);
      return true;
    }
    $('#p-add').addEventListener('click', addIt);
    $('#p-buy').addEventListener('click', () => { if (addIt()) location.href = 'cart.html'; });

    /* related */
    $('#related-grid').innerHTML = STORE.related(p, 4).map(r => productCard(r)).join('');
    UI.armImageFallbacks(root);
  }

  /* ================================================================= CART */
  function initCartPage() {
    const listEl = $('#cart-lines');
    const summary = $('#cart-summary');
    const emptyEl = $('#cart-empty-page');
    const block = $('#checkout-block');
    const confirmEl = $('#confirm');

    function render() {
      const items = Cart.items();
      const has = items.length > 0;
      const confirmVisible = !confirmEl.classList.contains('hidden');
      emptyEl.classList.toggle('hidden', has || confirmVisible);
      block.classList.toggle('hidden', !has);
      if (!has) return;

      listEl.innerHTML = items.map(line => {
        const p = STORE.byId(line.id);
        if (!p) return '';
        return `
        <div class="cart-row">
          <a href="product.html?id=${p.id}" class="cart-row-media">
            <img src="${img(p.images[0], 300)}" data-fallback="${esc(p.title)}" alt="${esc(p.title)}" class="w-full h-full object-cover" />
          </a>
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-4">
              <div>
                <a href="product.html?id=${p.id}" class="font-medium hover:text-flame transition">${esc(p.title)}</a>
                <div class="flex flex-wrap gap-1.5 mt-2">
                  <span class="tag">${esc(line.size)}</span>
                  <span class="tag">${esc(line.color)}</span>
                  <span class="tag tag-muted">SKU DRFT-${p.id.toUpperCase()}</span>
                </div>
              </div>
              <p class="font-medium shrink-0">${money(p.price * line.qty)}</p>
            </div>
            <div class="flex items-center justify-between mt-3">
              <div class="ci-qty">
                <button data-dec="${esc(line.key)}" aria-label="Decrease">−</button>
                <span>${line.qty}</span>
                <button data-inc="${esc(line.key)}" aria-label="Increase">+</button>
              </div>
              <button data-rm="${esc(line.key)}" class="text-sm text-ink/50 hover:text-flame underline underline-offset-4">Remove</button>
            </div>
          </div>
        </div>`;
      }).join('');
      UI.armImageFallbacks(listEl);

      const sub = Cart.subtotal();
      const ship = Cart.shipping();
      const pct = Math.min(100, Math.round((sub / Cart.FREE_SHIP_AT) * 100));
      $('#c-ship-bar').style.width = pct + '%';
      $('#c-ship-pct').textContent = pct + '%';
      $('#c-ship-msg').textContent = sub >= Cart.FREE_SHIP_AT
        ? 'Free shipping unlocked ✓' : `Add ${money(Cart.FREE_SHIP_AT - sub)} more for free shipping`;
      $('#c-subtotal').textContent = money(sub);
      $('#c-shipping').textContent = ship === 0 ? 'FREE' : money(ship);
      $('#c-total').textContent = money(sub + ship);
      $('#c-count').textContent = Cart.count() + (Cart.count() === 1 ? ' item' : ' items');
      $('#notes').value = Cart.notes();
    }

    /* order notes (persisted) */
    let noteTimer;
    $('#notes').addEventListener('input', (e) => {
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => Cart.setNotes(e.target.value), 250);
    });

    /* checkout → static demo confirmation */
    $('#checkout-btn').addEventListener('click', () => {
      const sub = Cart.subtotal(), ship = Cart.shipping();
      const ref = 'DRFT-' + Date.now().toString().slice(-6);
      $('#co-ref').textContent = ref;
      $('#co-items').textContent = Cart.count();
      $('#co-sub').textContent = money(sub);
      $('#co-ship').textContent = ship === 0 ? 'FREE' : money(ship);
      $('#co-total').textContent = money(sub + ship);
      $('#co-notes').textContent = Cart.notes() || '—';
      $('#confirm').classList.remove('hidden');
      $('#checkout-block').classList.add('hidden');
      $('#confirm').scrollIntoView({ behavior: 'smooth', block: 'center' });
      Cart.clear();
      render();
    });
    $('#co-again').addEventListener('click', () => {
      location.href = 'shop.html';
    });

    window.addEventListener('cart:change', render);
    render();
  }

  /* ============================================================== CONTACT */
  function initContact() {
    const form = $('#contact-form');
    if (!form) return;
    const okBox = $('#contact-ok');

    const rules = {
      name:    v => v.trim().length >= 2 || 'Please tell us your name.',
      email:   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.',
      subject: v => v !== '' || 'Choose a subject.',
      message: v => v.trim().length >= 10 || 'Message should be at least 10 characters.'
    };

    function validateField(input) {
      const res = rules[input.name](input.value);
      const bad = res !== true;
      input.classList.toggle('is-invalid', bad);
      const err = input.parentElement.querySelector('.field-error');
      if (err) {
        err.classList.toggle('hidden', !bad);
        if (bad) err.textContent = res;
      }
      return !bad;
    }

    $$('input, select, textarea', form).forEach(el => {
      el.addEventListener('blur', () => validateField(el));
      el.addEventListener('input', () => { if (el.classList.contains('is-invalid')) validateField(el); });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = $$('input, select, textarea', form);
      const allOk = fields.map(validateField).every(Boolean);
      if (!allOk) { fields.find(f => f.classList.contains('is-invalid'))?.focus(); return; }
      form.classList.add('hidden');
      okBox.classList.remove('hidden');
      okBox.focus();
    });
    $('#contact-again').addEventListener('click', () => {
      form.reset(); form.classList.remove('hidden'); okBox.classList.add('hidden');
      $$('.field-error', form).forEach(e => e.classList.add('hidden'));
      $$('input, select, textarea', form).forEach(f => f.classList.remove('is-invalid'));
    });
  }

  /* ================================================================ BOOT */
  document.addEventListener('DOMContentLoaded', () => {
    switch (page) {
      case 'home':    initHome(); break;
      case 'shop':    initShop(); break;
      case 'product': initProduct(); break;
      case 'cart':    initCartPage(); break;
      case 'contact': initContact(); break;
    }
  });
})();
