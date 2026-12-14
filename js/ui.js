/* =====================================================================
   DRFTWRK — shared UI chrome
   Renders announcement bar, header (sidebar button + centered wordmark +
   search/login/cart), left sidebar drawer, search drawer, cart drawer,
   login modal, quick-view modal, toast, mobile dock and footer.
   Every page mounts: <div id="chrome-header"></div> … <div id="chrome-footer"></div>
   ===================================================================== */
window.UI = (function () {

  const PAGES = [
    { href: 'index.html',          label: 'Home' },
    { href: 'shop.html',           label: 'Shop All' },
    { href: 'about.html',          label: 'About Us' },
    { href: 'contact.html',        label: 'Contact' },
    { href: 'shipping-returns.html', label: 'Shipping & Returns' },
    { href: 'size-guide.html',     label: 'Size Guide' }
  ];

  const money = (n) => 'Rs.' + Number(n).toLocaleString('en-PK', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const img = (id, w) => STORE.IMG(id, w);

  /* ---------------- shared svg snippets ---------------- */
  const ICONS = {
    menu: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/></svg>',
    search: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5" stroke-linecap="round"/></svg>',
    user: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="4"/><path d="M4.5 20c1.3-3.4 4.1-5 7.5-5s6.2 1.6 7.5 5" stroke-linecap="round"/></svg>',
    cart: '<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 4h2.2l2.3 11.2a1.8 1.8 0 0 0 1.8 1.4h8.3a1.8 1.8 0 0 0 1.8-1.4L20.5 8H6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="20" r="1.3" fill="currentColor" stroke="none"/><circle cx="17.5" cy="20" r="1.3" fill="currentColor" stroke="none"/></svg>',
    close: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18" stroke-linecap="round"/></svg>',
    arrow: '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14m0 0-6-6m6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    eye: '<svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="#171717" stroke-width="1.5"><path d="M1.7 10S4.9 4.4 10 4.4 18.3 10 18.3 10 15.1 15.6 10 15.6 1.7 10 1.7 10Z"/><circle cx="10" cy="10" r="2.6"/></svg>',
    fb: '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5H16.4V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.5v7h3.5Z"/></svg>',
    ig: '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>',
    yt: '<svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2c-.2-1-.9-1.7-1.9-2C18 4.7 12 4.7 12 4.7s-6 0-7.7.5c-1 .3-1.7 1-1.9 2C2 8.9 2 12 2 12s0 3.1.4 4.8c.2 1 .9 1.7 1.9 2 1.7.5 7.7.5 7.7.5s6 0 7.7-.5c1-.3 1.7-1 1.9-2 .4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.2V8.8l5.3 3.2L10 15.2Z"/></svg>'
  };

  /* ---------------- image fallback (never show empty boxes) ---------------- */
  const FALLBACK = (label = 'DRFTWRK') => {
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#2A2A2A"/><stop offset="1" stop-color="#0E6B5A"/>
        </linearGradient></defs>
        <rect width="600" height="750" fill="url(#g)"/>
        <text x="300" y="360" text-anchor="middle" font-family="Poppins,Arial" font-weight="800" font-size="44" fill="#fff">${label}</text>
        <text x="300" y="410" text-anchor="middle" font-family="Arial" font-size="20" fill="#FFE500">image unavailable</text>
      </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };
  function armImageFallbacks(root = document) {
    root.querySelectorAll('img[data-fallback]:not([data-armed])').forEach(el => {
      el.setAttribute('data-armed', '1');
      el.addEventListener('error', () => {
        if (el.dataset.failed) return;
        el.dataset.failed = '1';
        el.src = FALLBACK(el.dataset.fallback || 'DRFTWRK');
      }, { once: false });
      /* cover already-broken cached images */
      if (el.complete && el.naturalWidth === 0 && !el.dataset.failed) {
        el.dataset.failed = '1';
        el.src = FALLBACK(el.dataset.fallback || 'DRFTWRK');
      }
    });
  }

  /* ---------------- chrome markup ---------------- */
  function headerHTML() {
    const links = PAGES.map(p => `<li><a class="drawer-link !text-[1.35rem]" href="${p.href}">${p.label}</a></li>`).join('');
    const cats = STORE.CATEGORIES.filter(c => c.key !== 'all')
      .map(c => `<a class="cat-pill" href="shop.html?cat=${c.key}">${c.label}</a>`).join('');

    return `
    <!-- announcement -->
    <div class="bg-ink text-white">
      <div class="mx-auto max-w-[1440px] px-4 h-11 flex items-center justify-between gap-4">
        <button id="ann-prev" aria-label="Previous announcement" class="p-1 hover:opacity-70 transition">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M19 12H5m0 0 6-6m-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <p id="ann-text" class="flex items-center gap-2 text-[13px] sm:text-sm font-medium tracking-wide text-center">
          <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round"/></svg>
          <span>Clearance Drop&nbsp; | &nbsp;30% OFF</span>
        </p>
        <div class="flex items-center gap-1">
          <button id="ann-next" aria-label="Next announcement" class="p-1 hover:opacity-70 transition">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14m0 0-6-6m6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div class="hidden md:flex items-center gap-3 ml-4 pl-4 border-l border-white/20">
            <a href="#" aria-label="Facebook" class="hover:opacity-70 transition">${ICONS.fb}</a>
            <a href="#" aria-label="Instagram" class="hover:opacity-70 transition">${ICONS.ig}</a>
            <a href="#" aria-label="YouTube" class="hover:opacity-70 transition">${ICONS.yt}</a>
          </div>
        </div>
      </div>
    </div>

    <!-- header -->
    <header id="site-header" class="sticky top-0 z-40 bg-white border-b border-black/[0.06]">
      <div class="mx-auto max-w-[1440px] px-4 h-16 grid grid-cols-3 items-center">
        <div class="flex items-center gap-3">
          <button id="btn-menu" aria-label="Open menu" class="p-1 -ml-1 hover:opacity-60 transition">${ICONS.menu}</button>
          <a href="shop.html" class="hidden xl:inline text-[15px] font-medium hover:text-flame transition">Shop</a>
          <a href="about.html" class="hidden xl:inline text-[15px] font-medium hover:text-flame transition">About</a>
          <a href="contact.html" class="hidden xl:inline text-[15px] font-medium hover:text-flame transition">Contact</a>
        </div>

        <a href="index.html" class="justify-self-center font-display font-extrabold text-[21px] sm:text-[30px] leading-none tracking-tight select-none whitespace-nowrap">
          DRFTWRK<span class="align-super text-[9px] sm:text-[10px] font-semibold">®</span>
        </a>

        <div class="justify-self-end flex items-center gap-0 sm:gap-2">
          <button id="btn-search" aria-label="Search" class="p-1.5 sm:p-2 hover:opacity-60 transition">${ICONS.search}</button>
          <button id="btn-login" aria-label="Login" class="p-1.5 sm:p-2 hover:opacity-60 transition">${ICONS.user}</button>
          <button id="btn-cart" aria-label="Open cart" class="relative p-1.5 sm:p-2 hover:opacity-60 transition">
            ${ICONS.cart}
            <span id="cart-count" class="hidden absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-flame text-white text-[11px] font-semibold grid place-items-center">0</span>
          </button>
        </div>
      </div>
    </header>`;

  }

  function chromeFixedHTML() {
    const links = PAGES.map(p => `<li><a class="drawer-link !text-[1.35rem]" href="${p.href}">${p.label}</a></li>`).join('');
    const cats = STORE.CATEGORIES.filter(c => c.key !== 'all')
      .map(c => `<a class="cat-pill" href="shop.html?cat=${c.key}">${c.label}</a>`).join('');

    return `
    <!-- overlay -->
    <div id="overlay" class="fixed inset-0 z-40 bg-ink/40 opacity-0 pointer-events-none transition-opacity duration-300"></div>

    <!-- ======= LEFT SIDEBAR DRAWER ======= -->
    <aside id="drawer-menu" class="drawer left-0" role="dialog" aria-label="Menu" aria-hidden="true">
      <div class="flex items-center justify-between px-6 pt-6">
        <a href="index.html" class="font-display font-extrabold text-xl tracking-tight">DRFTWRK<span class="align-super text-[9px]">®</span></a>
        <button class="drawer-close w-11 h-11 rounded-full border border-black/15 grid place-items-center hover:bg-black/5 transition" aria-label="Close menu">${ICONS.close}</button>
      </div>

      <nav class="flex-1 overflow-y-auto px-6 py-7 relative" aria-label="Sidebar menu">
        <p class="text-[11px] uppercase tracking-[0.2em] text-ink/40 mb-3">Pages</p>
        <ul class="space-y-0.5 mb-7">${links}</ul>

        <p class="text-[11px] uppercase tracking-[0.2em] text-ink/40 mb-3">Featured Categories</p>
        <div class="flex flex-wrap gap-2 mb-7">${cats}</div>

        <p class="text-[11px] uppercase tracking-[0.2em] text-ink/40 mb-3">Account</p>
        <button id="side-login" class="w-full flex items-center justify-between rounded-xl bg-mist px-5 py-4 hover:bg-black/[0.06] transition">
          <span class="flex items-center gap-3 font-medium">${ICONS.user} Login / Register</span>
          <span class="text-ink/40">›</span>
        </button>
        <a href="cart.html" class="mt-2.5 w-full flex items-center justify-between rounded-xl bg-mist px-5 py-4 hover:bg-black/[0.06] transition">
          <span class="flex items-center gap-3 font-medium">${ICONS.cart} View Cart</span>
          <span class="text-ink/40">›</span>
        </a>

        <!-- slide-in submenu for account -->
        <div id="side-panel" class="hidden absolute inset-0 bg-white overflow-y-auto">
          <div class="flex items-center justify-between px-1 pt-1 pb-3 sticky top-0 bg-white">
            <button id="side-back" class="flex items-center gap-2 text-sm font-semibold">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5m0 0 6-6m-6 6 6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Back
            </button>
            <button class="drawer-close w-11 h-11 rounded-full border border-black/15 grid place-items-center" aria-label="Close menu">${ICONS.close}</button>
          </div>
          <div id="side-panel-body"></div>
        </div>
      </nav>

      <div class="px-6 py-5 border-t border-black/10 flex items-center justify-between">
        <button id="side-login-2" class="flex items-center gap-2 rounded-full bg-ink text-white px-6 py-3 text-sm font-semibold hover:bg-black transition">
          ${ICONS.user} Login
        </button>
        <div class="flex items-center gap-3 text-ink/70">
          <a href="#" aria-label="Facebook" class="hover:text-flame transition">${ICONS.fb}</a>
          <a href="#" aria-label="Instagram" class="hover:text-flame transition">${ICONS.ig}</a>
          <a href="#" aria-label="YouTube" class="hover:text-flame transition">${ICONS.yt}</a>
        </div>
      </div>
    </aside>

    <!-- ======= SEARCH DRAWER ======= -->
    <div id="drawer-search" class="drawer top-0 inset-x-0" role="dialog" aria-label="Search" aria-hidden="true">
      <div class="mx-auto max-w-3xl px-6 py-8">
        <div class="flex items-center justify-between mb-6">
          <p class="font-display font-semibold text-xl">Search</p>
          <button class="drawer-close w-11 h-11 rounded-full border border-black/15 grid place-items-center hover:bg-black/5 transition" aria-label="Close search">${ICONS.close}</button>
        </div>
        <form id="search-form" class="flex items-center gap-3 border-b-2 border-ink pb-3">
          ${ICONS.search}
          <input name="q" type="search" placeholder="Search hoodies, tees, sets…" aria-label="Search products"
                 class="flex-1 bg-transparent text-lg outline-none placeholder-ink/40" />
          <button class="text-sm font-semibold underline underline-offset-4">Go</button>
        </form>
        <p class="text-xs uppercase tracking-widest text-ink/40 mt-6 mb-3">Popular searches</p>
        <div class="flex flex-wrap gap-2">
          <button class="chip" data-q="hoodie">Hoodies</button>
          <button class="chip" data-q="tee">Tees</button>
          <button class="chip" data-q="denim">Denim</button>
          <button class="chip" data-q="set">Sets</button>
          <button class="chip" data-q="">Sale</button>
        </div>
      </div>
    </div>

    <!-- ======= CART DRAWER ======= -->
    <aside id="drawer-cart" class="drawer right-0" role="dialog" aria-label="Cart" aria-hidden="true">
      <div class="flex items-center justify-between px-6 pt-6 pb-4 border-b border-black/10">
        <p class="font-display font-semibold text-2xl">Cart</p>
        <button class="drawer-close w-11 h-11 rounded-full border border-black/15 grid place-items-center hover:bg-black/5 transition" aria-label="Close cart">${ICONS.close}</button>
      </div>
      <div id="cart-empty" class="flex-1 flex flex-col items-center justify-center px-8 text-center gap-3">
        <p class="font-display font-semibold text-2xl leading-snug">Your cart is<br/>currently empty.</p>
        <p class="text-ink/60 text-sm mt-2">Not sure where to start?<br/>These are our fan favourites:</p>
        <div class="w-full max-w-xs space-y-2.5 mt-3">
          ${['Summer Capsule 2X26', 'Utility Cargos', 'Essential Tops', 'Matching Sets', 'Winter Studio']
            .map(f => `<a href="shop.html" class="fave-pill">${f} <span>→</span></a>`).join('')}
        </div>
      </div>
      <div id="cart-filled" class="hidden flex-1 flex-col">
        <div class="px-6 py-4 bg-mist">
          <div class="flex justify-between text-[13px] font-medium mb-2">
            <span id="ship-msg">Add Rs.5,000 more for free shipping</span>
            <span id="ship-pct">0%</span>
          </div>
          <div class="h-1.5 rounded-full bg-black/10 overflow-hidden">
            <div id="ship-bar" class="h-full w-0 bg-flame rounded-full transition-all duration-500"></div>
          </div>
        </div>
        <div id="cart-items" class="flex-1 overflow-y-auto px-6 py-4 space-y-4"></div>
        <div class="border-t border-black/10 px-6 py-5 space-y-4">
          <div class="flex justify-between font-semibold"><span>Subtotal</span><span id="cart-subtotal">Rs.0.00</span></div>
          <p class="text-xs text-ink/50">Shipping and discounts calculated at checkout.</p>
          <a href="cart.html" class="block w-full rounded-full bg-ink text-white py-4 text-sm font-semibold text-center hover:bg-black transition">Checkout</a>
          <button class="drawer-close w-full text-sm font-medium underline underline-offset-4">Continue shopping</button>
        </div>
      </div>
    </aside>

    <!-- ======= LOGIN MODAL ======= -->
    <div id="login-modal" class="fixed inset-0 z-50 hidden items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Login">
      <div class="absolute inset-0 bg-ink/50" data-login-close></div>
      <div class="relative bg-white rounded-2xl w-full max-w-md p-7 sm:p-9 shadow-2xl">
        <div class="flex items-start justify-between">
          <div>
            <p class="text-xs uppercase tracking-[0.2em] text-ink/40">Members</p>
            <h2 class="font-display font-semibold text-2xl mt-1">Login / Register</h2>
          </div>
          <button data-login-close class="w-10 h-10 rounded-full border border-black/15 grid place-items-center hover:bg-black/5 transition" aria-label="Close">${ICONS.close}</button>
        </div>
        <form id="login-form" class="mt-6 space-y-4" novalidate>
          <div>
            <label class="field-label" for="login-email">Email</label>
            <input id="login-email" type="email" class="field" placeholder="you@example.com" autocomplete="email" />
            <p class="field-error hidden">Enter a valid email address.</p>
          </div>
          <div>
            <label class="field-label" for="login-pass">Password</label>
            <input id="login-pass" type="password" class="field" placeholder="••••••••" autocomplete="current-password" />
            <p class="field-error hidden">Password must be at least 6 characters.</p>
          </div>
          <button class="w-full rounded-full bg-ink text-white py-3.5 text-sm font-semibold hover:bg-black transition">Continue</button>
          <p class="text-xs text-center text-ink/45">Demo storefront — accounts are not created.</p>
        </form>
      </div>
    </div>

    <!-- ======= QUICK VIEW MODAL ======= -->
    <div id="quickview" class="fixed inset-0 z-50 hidden items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Quick view">
      <div id="quickview-bg" class="absolute inset-0 bg-ink/50"></div>
      <div class="relative bg-white rounded-2xl w-full max-w-3xl grid sm:grid-cols-2 overflow-hidden shadow-2xl max-h-[92vh]">
        <div id="qv-media" class="bg-mist min-h-[240px] sm:min-h-full"></div>
        <div class="p-6 sm:p-8 flex flex-col overflow-y-auto">
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="text-xs uppercase tracking-widest text-ink/40" id="qv-cat">Category</p>
              <h3 class="font-display font-semibold text-2xl mt-1" id="qv-title">Product</h3>
              <a id="qv-link" href="#" class="text-sm underline underline-offset-4 mt-1 inline-block">View full details</a>
            </div>
            <button id="qv-close" class="w-10 h-10 shrink-0 rounded-full border border-black/15 grid place-items-center hover:bg-black/5 transition" aria-label="Close quick view">${ICONS.close}</button>
          </div>
          <p class="mt-4 text-lg" id="qv-price"></p>
          <p class="mt-4 text-sm text-ink/60 leading-relaxed" id="qv-desc"></p>
          <p class="text-xs uppercase tracking-widest text-ink/40 mt-6 mb-2">Size</p>
          <div class="flex flex-wrap gap-2" id="qv-sizes"></div>
          <button id="qv-add" class="mt-6 w-full rounded-full bg-ink text-white py-4 text-sm font-semibold hover:bg-black transition">Add to cart</button>
        </div>
      </div>
    </div>

    <!-- ======= TOAST ======= -->
    <div id="toast" class="fixed bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 z-[60] rounded-full bg-ink text-white text-sm font-medium px-6 py-3 opacity-0 translate-y-3 pointer-events-none transition-all duration-300"></div>`;
  }

  function dockHTML() {
    return `
    <nav class="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-black/10 grid grid-cols-4" aria-label="Mobile dock">
      <a href="index.html" class="dock"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1v-8Z" stroke-linejoin="round"/></svg><span>Home</span></a>
      <a href="shop.html" class="dock"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/></svg><span>Shop</span></a>
      <button id="dock-search" class="dock"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5" stroke-linecap="round"/></svg><span>Search</span></button>
      <button id="dock-cart" class="dock"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 4h2.2l2.3 11.2a1.8 1.8 0 0 0 1.8 1.4h8.3a1.8 1.8 0 0 0 1.8-1.4L20.5 8H6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="20" r="1.3" fill="currentColor" stroke="none"/><circle cx="17.5" cy="20" r="1.3" fill="currentColor" stroke="none"/></svg><span>Cart</span></button>
    </nav>`;
  }

  function footerHTML() {
    const shopLinks = STORE.CATEGORIES.filter(c => c.key !== 'all')
      .map(c => `<li><a href="shop.html?cat=${c.key}">${c.label}</a></li>`).join('');
    return `
    <footer class="bg-ink text-white rounded-t-3xl relative">
      <div class="mx-auto max-w-[1440px] px-6 md:px-10 pt-14 pb-8">
        <div class="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr_1.4fr]">
          <div>
            <a href="index.html" class="font-display font-extrabold text-2xl tracking-tight">DRFTWRK<span class="align-super text-[10px]">®</span></a>
            <p class="mt-4 text-white/60 text-sm leading-relaxed max-w-xs">
              DRFTWRK started as a small studio cutting tees for late-night skate sessions. Today it's an independent
              streetwear label making heavyweight, unisex garments in limited runs — and refusing to take itself too seriously.
            </p>
            <div class="flex items-center gap-4 mt-6">
              <a href="#" aria-label="Facebook" class="hover:text-acid transition">${ICONS.fb}</a>
              <a href="#" aria-label="Instagram" class="hover:text-acid transition">${ICONS.ig}</a>
              <a href="#" aria-label="YouTube" class="hover:text-acid transition">${ICONS.yt}</a>
            </div>
          </div>
          <div>
            <p class="footer-title">Shop</p>
            <ul class="footer-links">
              <li><a href="shop.html">New Drops</a></li>
              ${shopLinks}
              <li><a href="shop.html?cat=all">Sale</a></li>
            </ul>
          </div>
          <div>
            <p class="footer-title">Support</p>
            <ul class="footer-links">
              <li><a href="shipping-returns.html">Shipping &amp; Returns</a></li>
              <li><a href="size-guide.html">Size Guide</a></li>
              <li><a href="about.html">About Us</a></li>
              <li><a href="contact.html">Contact</a></li>
              <li><a href="contact.html#faq">FAQs</a></li>
            </ul>
          </div>
          <div>
            <p class="footer-title">Newsletter</p>
            <p class="text-white/60 text-sm mb-4">Front-row seat to the latest drops and members-only perks.</p>
            <form id="newsletter" class="flex items-center gap-2 bg-white/10 rounded-full p-1.5 pl-5 focus-within:bg-white/15 transition">
              <input type="email" required placeholder="Enter your email" aria-label="Email address"
                     class="flex-1 bg-transparent text-sm placeholder-white/45 outline-none py-2" />
              <button aria-label="Subscribe" class="w-10 h-10 shrink-0 rounded-full bg-white text-ink grid place-items-center hover:bg-acid transition">${ICONS.arrow}</button>
            </form>
            <p id="newsletter-ok" class="hidden mt-3 text-acid text-sm">You're on the list. See you at the next drop.</p>
          </div>
        </div>
        <div class="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/45 text-xs">
          <p>© 2026 DRFTWRK — demo storefront prototype. All product names original.</p>
          <div class="flex items-center gap-2">
            <span class="pay-pill">Cards</span><span class="pay-pill">Wallets</span><span class="pay-pill">COD</span>
          </div>
        </div>
      </div>
    </footer>`;
  }

  /* ---------------- drawers / modals ---------------- */
  let openDrawer = null;
  const $ = (s) => document.querySelector(s);

  function open(name) {
    closeAll();
    const el = document.getElementById('drawer-' + name);
    if (!el) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    $('#overlay').classList.remove('opacity-0', 'pointer-events-none');
    document.body.style.overflow = 'hidden';
    openDrawer = name;
    if (name === 'search') setTimeout(() => el.querySelector('input')?.focus(), 350);
  }
  function closeAll() {
    document.querySelectorAll('.drawer').forEach(d => { d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true'); });
    $('#overlay').classList.add('opacity-0', 'pointer-events-none');
    if (!isModalOpen()) document.body.style.overflow = '';
    openDrawer = null;
  }
  function isModalOpen() {
    return !document.getElementById('quickview').classList.contains('hidden') ||
           !document.getElementById('login-modal').classList.contains('hidden');
  }

  function openLogin() {
    closeAll();
    const m = $('#login-modal');
    m.classList.remove('hidden'); m.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }
  function closeLogin() {
    const m = $('#login-modal');
    m.classList.add('hidden'); m.classList.remove('flex');
    if (!openDrawer) document.body.style.overflow = '';
  }

  /* ---------------- cart drawer rendering ---------------- */
  function renderCartDrawer() {
    const count = Cart.count();
    const badge = $('#cart-count');
    badge.textContent = count;
    badge.classList.toggle('hidden', count === 0);

    $('#cart-empty').classList.toggle('hidden', count > 0);
    const filled = $('#cart-filled');
    filled.classList.toggle('hidden', count === 0);
    filled.classList.toggle('flex', count > 0);
    if (count === 0) return;

    $('#cart-items').innerHTML = Cart.items().map(line => {
      const p = STORE.byId(line.id);
      if (!p) return '';
      return `
      <div class="ci">
        <a href="product.html?id=${p.id}" class="ci-media">
          <img src="${img(p.images[0], 200)}" data-fallback="${esc(p.title)}" alt="${esc(p.title)}" class="w-full h-full object-cover" />
        </a>
        <div>
          <a href="product.html?id=${p.id}" class="text-sm font-medium leading-snug hover:text-flame transition">${esc(p.title)}</a>
          <p class="text-sm mt-1">${money(p.price)}</p>
          <div class="flex flex-wrap gap-1.5 mt-1.5">
            <span class="tag">${esc(line.size)}</span><span class="tag">${esc(line.color)}</span>
          </div>
          <div class="ci-qty mt-2">
            <button data-dec="${esc(line.key)}" aria-label="Decrease quantity">−</button>
            <span>${line.qty}</span>
            <button data-inc="${esc(line.key)}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button data-rm="${esc(line.key)}" class="text-ink/40 hover:text-flame text-xl leading-none" aria-label="Remove">×</button>
      </div>`;
    }).join('');

    const sub = Cart.subtotal();
    const pct = Math.min(100, Math.round((sub / Cart.FREE_SHIP_AT) * 100));
    $('#ship-bar').style.width = pct + '%';
    $('#ship-pct').textContent = pct + '%';
    $('#ship-msg').textContent = sub >= Cart.FREE_SHIP_AT
      ? 'Free shipping unlocked ✓'
      : `Add ${money(Cart.FREE_SHIP_AT - sub)} more for free shipping`;
    $('#cart-subtotal').textContent = money(sub);
    armImageFallbacks($('#cart-items'));
  }

  /* ---------------- quick view ---------------- */
  let qvProduct = null, qvSize = null;
  function openQuickView(id) {
    const p = STORE.byId(id);
    if (!p) return;
    qvProduct = p; qvSize = p.sizes.includes('M') ? 'M' : p.sizes[0];
    $('#qv-media').innerHTML =
      `<img src="${img(p.images[0], 800)}" data-fallback="${esc(p.title)}" alt="${esc(p.title)}" class="w-full h-full object-cover" />`;
    $('#qv-cat').textContent = p.cat + ' · ' + p.fit + ' fit';
    $('#qv-title').textContent = p.title;
    $('#qv-link').href = `product.html?id=${p.id}`;
    $('#qv-price').innerHTML =
      `<span class="text-sale font-medium">${money(p.price)}</span>` +
      (p.was ? ` <span class="text-ink/45 line-through text-base ml-2">${money(p.was)}</span>` : '');
    $('#qv-desc').textContent = p.desc;
    $('#qv-sizes').innerHTML = p.sizes.map(s =>
      `<button class="size ${s === qvSize ? 'is-active' : ''}" data-qvsize="${s}">${s}</button>`).join('');
    const qv = $('#quickview');
    qv.classList.remove('hidden'); qv.classList.add('flex');
    document.body.style.overflow = 'hidden';
    armImageFallbacks(qv);
  }
  function closeQuickView() {
    const qv = $('#quickview');
    qv.classList.add('hidden'); qv.classList.remove('flex');
    if (!openDrawer) document.body.style.overflow = '';
  }

  /* ---------------- toast ---------------- */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.remove('opacity-0', 'translate-y-3');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add('opacity-0', 'translate-y-3'), 2200);
  }

  /* ---------------- announcement rotator ---------------- */
  const ANNOUNCEMENTS = [
    'Clearance Drop  |  30% OFF',
    'Free shipping on orders over Rs.5,000',
    'New Summer Drops just landed',
    'Student discount  |  15% OFF with code DRFT15'
  ];
  function initAnnouncement() {
    let i = 0;
    const span = $('#ann-text span');
    const show = (n) => {
      i = (n + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length;
      span.style.opacity = 0;
      setTimeout(() => { span.textContent = ANNOUNCEMENTS[i]; span.style.opacity = 1; }, 180);
    };
    $('#ann-next').addEventListener('click', () => show(i + 1));
    $('#ann-prev').addEventListener('click', () => show(i - 1));
    setInterval(() => show(i + 1), 5000);
  }

  /* ---------------- init ---------------- */
  function init() {
    const head = document.getElementById('chrome-header');
    const foot = document.getElementById('chrome-footer');
    if (head) head.innerHTML = headerHTML() + chromeFixedHTML();
    if (foot) foot.innerHTML = footerHTML() + dockHTML();

    armImageFallbacks(document);

    /* buttons */
    $('#btn-menu')?.addEventListener('click', () => open('menu'));
    $('#btn-search')?.addEventListener('click', () => open('search'));
    $('#btn-cart')?.addEventListener('click', () => open('cart'));
    $('#dock-search')?.addEventListener('click', () => open('search'));
    $('#dock-cart')?.addEventListener('click', () => open('cart'));
    $('#overlay')?.addEventListener('click', closeAll);
    document.querySelectorAll('.drawer-close').forEach(b => b.addEventListener('click', closeAll));
    document.querySelectorAll('#drawer-menu a').forEach(a => a.addEventListener('click', closeAll));

    /* login */
    $('#btn-login')?.addEventListener('click', openLogin);
    $('#side-login')?.addEventListener('click', openLogin);
    $('#side-login-2')?.addEventListener('click', openLogin);
    document.querySelectorAll('[data-login-close]').forEach(b => b.addEventListener('click', closeLogin));
    $('#login-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('#login-email'), pass = $('#login-pass');
      let ok = true;
      const setErr = (input, bad) => {
        input.classList.toggle('is-invalid', bad);
        input.parentElement.querySelector('.field-error').classList.toggle('hidden', !bad);
        if (bad) ok = false;
      };
      setErr(email, !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value));
      setErr(pass, pass.value.length < 6);
      if (!ok) return;
      closeLogin();
      toast('Demo only — login is disabled in this prototype.');
      e.target.reset();
    });

    /* sidebar account slide-in panel */
    $('#side-login')?.addEventListener('click', () => {}); /* handled above */
    $('#side-back')?.addEventListener('click', () => $('#side-panel').classList.add('hidden'));

    /* search */
    $('#search-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = e.target.q.value.trim();
      location.href = 'shop.html' + (q ? '?q=' + encodeURIComponent(q) : '');
    });
    document.querySelectorAll('.chip[data-q]').forEach(c =>
      c.addEventListener('click', () => { location.href = 'shop.html' + (c.dataset.q ? '?q=' + encodeURIComponent(c.dataset.q) : ''); }));

    /* escape closes everything */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeAll(); closeQuickView(); closeLogin(); }
    });

    /* quick view wiring (event delegation) */
    document.addEventListener('click', (e) => {
      const q = e.target.closest('[data-quick]');
      if (q) { e.preventDefault(); openQuickView(q.dataset.quick); return; }
      const qs = e.target.closest('[data-qvsize]');
      if (qs) {
        qvSize = qs.dataset.qvsize;
        $('#qv-sizes').querySelectorAll('.size').forEach(s => s.classList.toggle('is-active', s === qs));
        return;
      }
      const inc = e.target.closest('[data-inc]');
      if (inc) { const l = Cart.items().find(i => i.key === inc.dataset.inc); if (l) Cart.setQty(l.key, l.qty + 1); return; }
      const dec = e.target.closest('[data-dec]');
      if (dec) { const l = Cart.items().find(i => i.key === dec.dataset.dec); if (l) Cart.setQty(l.key, l.qty - 1); return; }
      const rm = e.target.closest('[data-rm]');
      if (rm) { Cart.remove(rm.dataset.rm); return; }
    });
    $('#qv-close')?.addEventListener('click', closeQuickView);
    $('#quickview-bg')?.addEventListener('click', closeQuickView);
    $('#qv-add')?.addEventListener('click', () => {
      if (!qvProduct) return;
      Cart.add(qvProduct.id, qvSize, qvProduct.colors[0].name);
      closeQuickView();
      open('cart');
      toast(qvProduct.title + ' added to cart');
    });

    /* newsletter */
    $('#newsletter')?.addEventListener('submit', (e) => {
      e.preventDefault();
      e.target.reset();
      $('#newsletter-ok').classList.remove('hidden');
    });

    /* cart events */
    window.addEventListener('cart:change', renderCartDrawer);
    renderCartDrawer();
    initAnnouncement();
  }

  document.addEventListener('DOMContentLoaded', init);

  return { open, closeAll, openCart: () => open('cart'), openLogin, closeLogin, toast, money, esc, img, armImageFallbacks, ICONS };
})();
