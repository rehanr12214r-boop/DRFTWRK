/* =====================================================================
   DRFTWRK — cart store (localStorage, cross-tab + cross-page synced)
   Item shape: { key, id, size, color, qty }   key = id|size|color
   ===================================================================== */
window.Cart = (function () {
  const KEY = 'drftwrk_cart_v1';
  const NOTES_KEY = 'drftwrk_notes_v1';
  const FREE_SHIP_AT = 5000;
  const SHIP_FLAT = 250;

  let items = read();

  function read() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(raw) ? raw.filter(i => i && i.id && i.qty > 0) : [];
    } catch (e) { return []; }
  }
  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* private mode */ }
    emit();
  }
  function emit() { window.dispatchEvent(new CustomEvent('cart:change', { detail: snapshot() })); }
  function snapshot() { return { items: items.slice(), count: count(), subtotal: subtotal() }; }

  function count() { return items.reduce((s, i) => s + i.qty, 0); }
  function subtotal() {
    return items.reduce((s, i) => {
      const p = STORE.byId(i.id);
      return s + (p ? p.price * i.qty : 0);
    }, 0);
  }
  function shipping() {
    const sub = subtotal();
    if (sub === 0 || sub >= FREE_SHIP_AT) return 0;
    return SHIP_FLAT;
  }
  function total() { return subtotal() + shipping(); }

  function add(id, size, color, qty = 1) {
    const key = `${id}|${size}|${color}`;
    const line = items.find(i => i.key === key);
    if (line) line.qty += qty;
    else items.push({ key, id, size, color, qty });
    persist();
    return key;
  }
  function setQty(key, qty) {
    const line = items.find(i => i.key === key);
    if (!line) return;
    if (qty <= 0) return remove(key);
    line.qty = Math.min(qty, 99);
    persist();
  }
  function remove(key) {
    items = items.filter(i => i.key !== key);
    persist();
  }
  function clear() {
    items = [];
    try { localStorage.removeItem(NOTES_KEY); } catch (e) {}
    persist();
  }
  function notes() {
    try { return localStorage.getItem(NOTES_KEY) || ''; } catch (e) { return ''; }
  }
  function setNotes(v) {
    try { localStorage.setItem(NOTES_KEY, v); } catch (e) {}
  }

  /* sync when another tab/page writes the same storage */
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) { items = read(); emit(); }
  });

  return {
    FREE_SHIP_AT, SHIP_FLAT,
    items: () => items.slice(),
    count, subtotal, shipping, total,
    add, setQty, remove, clear,
    notes, setNotes
  };
})();
