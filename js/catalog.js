/* =====================================================================
   DRFTWRK — catalog data (original brand, real photography via Unsplash)
   All photo IDs below were HTTP-verified (200) before shipping.
   ===================================================================== */
window.STORE = window.STORE || {};

/* image helper — width-parametrised Unsplash URL */
STORE.IMG = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

STORE.CATEGORIES = [
  { key: 'all',       label: 'All' },
  { key: 'tees',      label: 'Tees' },
  { key: 'hoodies',   label: 'Hoodies' },
  { key: 'outerwear', label: 'Outerwear' },
  { key: 'bottoms',   label: 'Bottoms' },
  { key: 'sets',      label: 'Sets' }
];

STORE.FITS = ['Oversize', 'Relaxed', 'Straight'];

const P = (o) => Object.assign({
  sizes: ['S', 'M', 'L', 'XL'],
  featured: false,
  badge: null
}, o);

STORE.PRODUCTS = [
  P({
    id: 'p01', cat: 'tees', fit: 'Oversize',
    title: 'Skeleton Print Tee | Black',
    price: 1850, was: 2500, gsm: 240,
    colors: [{ name: 'Black', hex: '#171717' }, { name: 'Bone', hex: '#E7E1D4' }],
    images: ['photo-1503341504253-dff4815485f1', 'photo-1583743814966-8936f5b7be1a'],
    desc: 'Boxy 240 GSM jersey tee with a puff-print skeleton graphic across the chest. Dropped shoulders, ribbed collar, garment-washed for a broken-in feel.',
    featured: true, badge: 'Most Popular'
  }),
  P({
    id: 'p02', cat: 'hoodies', fit: 'Relaxed',
    title: 'Panel Fleece Hoodie | Onyx',
    price: 4200, was: 5900, gsm: 460,
    colors: [{ name: 'Onyx', hex: '#1F1F1F' }, { name: 'Ash', hex: '#8B8B8B' }],
    images: ['photo-1578681994506-b8f463449011', 'photo-1556821840-3a63f95609a7'],
    desc: 'Heavy 460 GSM brushed-back fleece with contrast panel stitching, kangaroo pocket and a double-layer hood. Built for cold platforms and later trains.',
    featured: true, badge: 'Save Rs.1,700'
  }),
  P({
    id: 'p03', cat: 'tees', fit: 'Oversize',
    title: 'Boxy Blank Tee | Bone',
    price: 1850, was: 2500, gsm: 260,
    colors: [{ name: 'Bone', hex: '#EDE7DA' }, { name: 'Black', hex: '#171717' }],
    images: ['photo-1581655353564-df123a1eb820', 'photo-1521572163474-6864f9cf17ab'],
    desc: 'The blank that started it: 260 GSM combed cotton, boxy body, seamless collar. Screen-print ready or clean on its own.',
    featured: true, badge: 'Save Rs.650'
  }),
  P({
    id: 'p04', cat: 'hoodies', fit: 'Relaxed',
    title: 'Heavy Crewneck | Chalk',
    price: 3900, was: 4800, gsm: 420,
    colors: [{ name: 'Chalk', hex: '#F2F0EA' }, { name: 'Charcoal', hex: '#3B3B3B' }],
    images: ['photo-1620799140408-edc6dcb6d633', 'photo-1603252109303-2751441dd157'],
    desc: '420 GSM loopback crewneck with ribbed side panels and a vintage-wash finish. Layer it over a tee or under the bomber.',
    featured: true, badge: 'Save Rs.900'
  }),
  P({
    id: 'p05', cat: 'tees', fit: 'Oversize',
    title: 'Circle Logo Tee | Black',
    price: 2100, was: 2800, gsm: 240,
    colors: [{ name: 'Black', hex: '#171717' }, { name: 'White', hex: '#FAFAFA' }],
    images: ['photo-1618354691373-d851c5c3a990', 'photo-1576871337622-98d48d1cf531'],
    desc: 'Minimal chest-circle mark on a heavyweight blank. Runs big — size down for a regular fit.',
    badge: 'Save Rs.700'
  }),
  P({
    id: 'p06', cat: 'tees', fit: 'Oversize',
    title: 'Oversize Ink Tee | Washed Black',
    price: 2300, was: 3000, gsm: 250,
    colors: [{ name: 'Washed Black', hex: '#2C2C2C' }],
    images: ['photo-1583743814966-8936f5b7be1a', 'photo-1503341504253-dff4815485f1'],
    desc: 'Sun-faded black tee with a front typographic hit. The wash means no two pieces are identical.',
    badge: 'New In', darkBadge: true
  }),
  P({
    id: 'p07', cat: 'outerwear', fit: 'Relaxed',
    title: 'Bomber Jacket | Rust',
    price: 6400, was: 7900, gsm: 0,
    fabric: 'Water-resistant nylon shell',
    colors: [{ name: 'Rust', hex: '#B4623C' }, { name: 'Black', hex: '#171717' }],
    images: ['photo-1591047139829-d91aecb6caea', 'photo-1611312449408-fcece27cdbb7'],
    desc: 'Satin-touch nylon bomber with ribbed cuffs, dual zip pockets and a printed lining. The layering piece for off-season nights.',
    featured: true, badge: 'Save Rs.1,500'
  }),
  P({
    id: 'p08', cat: 'tees', fit: 'Relaxed',
    title: 'Boxy Tee | Sage',
    price: 1950, was: 2500, gsm: 240,
    colors: [{ name: 'Sage', hex: '#A9B8A6' }, { name: 'Chalk', hex: '#F2F0EA' }],
    images: ['photo-1523381210434-271e8be1f52b', 'photo-1562157873-818bc0726f68'],
    desc: 'Earthy sage tee in the same 240 GSM body as the blank. Pairs with everything in the bottoms drawer.',
    badge: 'Save Rs.550'
  }),
  P({
    id: 'p09', cat: 'tees', fit: 'Oversize',
    title: 'Boxed Graphic Tee | White',
    price: 2400, was: 3100, gsm: 240,
    colors: [{ name: 'White', hex: '#FAFAFA' }, { name: 'Black', hex: '#171717' }],
    images: ['photo-1527719327859-c6ce80353573', 'photo-1554568218-0f1715e72254'],
    desc: 'Boxy front-hit graphic on a heavyweight blank. Printed in small batches, never restocked in the same run.',
    featured: true, badge: 'Save Rs.700'
  }),
  P({
    id: 'p10', cat: 'bottoms', fit: 'Straight',
    title: 'Wide Denim | Indigo',
    price: 4600, was: 5500, gsm: 0,
    fabric: '13 oz rigid denim',
    colors: [{ name: 'Indigo', hex: '#3F4E8A' }, { name: 'Washed Blue', hex: '#7C93B8' }],
    images: ['photo-1582552938357-32b906df40cb', 'photo-1602293589930-45aad59ba3ab'],
    desc: 'Straight-leg 13 oz denim with a wide thigh and a clean break over the shoe. No distressing, no gimmicks.',
    featured: true, badge: 'Save Rs.900'
  }),
  P({
    id: 'p11', cat: 'bottoms', fit: 'Straight',
    title: 'Everyday Trouser | Stone',
    price: 3400, was: 4200, gsm: 0,
    fabric: 'Cotton twill',
    colors: [{ name: 'Stone', hex: '#B9B2A3' }, { name: 'Black', hex: '#171717' }],
    images: ['photo-1473966968600-fa801b869a1a', 'photo-1479064555552-3ef4979f8908'],
    desc: 'Pleated cotton twill with a relaxed taper and hidden drawcord. Office-to-street in one step.',
    badge: 'Save Rs.800'
  }),
  P({
    id: 'p12', cat: 'sets', fit: 'Relaxed',
    title: 'Weekend Set | Rose',
    price: 6900, was: 8200, gsm: 380,
    colors: [{ name: 'Rose', hex: '#C98A93' }, { name: 'Ash', hex: '#8B8B8B' }],
    images: ['photo-1516826957135-700dedea698c', 'photo-1626497764746-6dc36546b388'],
    desc: 'Matching hoodie + wide-leg duo in brushed fleece. Sold together, worn separately, never mismatched.',
    featured: true, badge: 'Save Rs.1,300'
  }),
  P({
    id: 'p13', cat: 'outerwear', fit: 'Relaxed',
    title: 'Flannel Overshirt | Amber',
    price: 4300, was: 5200, gsm: 0,
    fabric: 'Brushed cotton flannel',
    colors: [{ name: 'Amber', hex: '#B8863B' }, { name: 'Forest', hex: '#2F4A3C' }],
    images: ['photo-1607345366928-199ea26cfe3e', 'photo-1576871337622-98d48d1cf531'],
    desc: 'Heavy brushed flannel with a boxy cut and chest pockets. Wear it open over the skeleton tee.',
    badge: 'Save Rs.900'
  }),
  P({
    id: 'p14', cat: 'tees', fit: 'Relaxed',
    title: 'Studio Tee | Cloud',
    price: 2100, was: 2600, gsm: 220,
    colors: [{ name: 'Cloud', hex: '#DDE3E8' }, { name: 'Black', hex: '#171717' }],
    images: ['photo-1552374196-c4e7ffc6e126', 'photo-1613852348851-df1739db8201'],
    desc: 'The lightest tee in the lineup — 220 GSM for humid days and long walks home.',
    badge: 'Save Rs.500'
  }),
  P({
    id: 'p15', cat: 'hoodies', fit: 'Oversize',
    title: 'Studio Hoodie | Chalk',
    price: 4100, was: 5200, gsm: 440,
    colors: [{ name: 'Chalk', hex: '#F2F0EA' }, { name: 'Black', hex: '#171717' }],
    images: ['photo-1620799140188-3b2a02fd9a77', 'photo-1556821840-3a63f95609a7'],
    desc: '440 GSM oversized hoodie with a double-layer hood, kangaroo pocket and a heavy ribbed hem.',
    featured: true, badge: 'Save Rs.1,100'
  }),
  P({
    id: 'p16', cat: 'outerwear', fit: 'Straight',
    title: 'Denim Trucker | Indigo',
    price: 5600, was: 6800, gsm: 0,
    fabric: '12 oz denim',
    colors: [{ name: 'Indigo', hex: '#41527F' }],
    images: ['photo-1611312449408-fcece27cdbb7', 'photo-1512436991641-6745cdb1723f'],
    desc: 'Classic trucker silhouette cut from rigid 12 oz denim. It gets better the more you wear it.',
    badge: 'Save Rs.1,200'
  })
];

STORE.byId = (id) => STORE.PRODUCTS.find(p => p.id === id) || null;

STORE.related = (product, n = 4) =>
  STORE.PRODUCTS.filter(p => p.cat === product.cat && p.id !== product.id).slice(0, n);

/* lookbook / editorial photography (page decoration) */
STORE.LOOKBOOK = {
  hero:      'photo-1503341504253-dff4815485f1',
  editorial: 'photo-1516826957135-700dedea698c',
  store:     'photo-1441986300917-64674bd600d8',
  rack:      'photo-1626497764746-6dc36546b388',
  flatlay:   'photo-1479064555552-3ef4979f8908',
  caps:      'photo-1622445275576-721325763afe'
};
