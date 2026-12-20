// Wardrobe app, built 20261221-035005 from wardrobe/app (edit those files, then run: ruby build.rb)
const __m = {};
// ---- js/taxonomy.js ----
__m['js/taxonomy.js'] = (() => {
// Categories, filters and defaults for the wardrobe.
// To add a category, type or filter option, edit the lists below — the app picks them up automatically.

const COLORS = [
  ['Black', '#111111'], ['White', '#ffffff'], ['Off White', '#f3eee2'], ['Cream', '#f3e3bd'],
  ['Beige', '#d8c3a0'], ['Tan', '#b98b5e'], ['Brown', '#6e4a2f'], ['Khaki', '#a99b6a'],
  ['Olive', '#5f6b2e'], ['Green', '#2f8a4e'], ['Lime Green', '#9bd35a'], ['Sea Green', '#3aa58a'],
  ['Teal', '#127c7c'], ['Turquoise', '#3cc6c6'], ['Light Blue', '#9cc8ec'], ['Blue', '#2a63c9'],
  ['Navy Blue', '#1f2a55'], ['Lavender', '#bba7e0'], ['Purple', '#6b3fa0'], ['Magenta', '#c02a7a'],
  ['Pink', '#f2a2bf'], ['Peach', '#f7c2a2'], ['Coral', '#f2785c'], ['Red', '#cc2b2b'],
  ['Maroon', '#6e1a24'], ['Rust', '#b4532a'], ['Orange', '#ef8a1f'], ['Mustard', '#d9a521'],
  ['Yellow', '#f4d63b'], ['Gold', '#c9a24a'], ['Silver', '#bfc3c7'], ['Grey', '#8a8d91'],
  ['Charcoal', '#3b4045'], ['Multi', null],
];
const COLOR_HEX = Object.fromEntries(COLORS);

const ATTRS = {
  pattern: { label: 'Pattern', options: ['Solid', 'Striped', 'Checked', 'Floral', 'Printed', 'Geometric', 'Polka dots', 'Paisley', 'Ethnic motif', 'Abstract', 'Animal print', 'Graphic / text', 'Colourblocked', 'Tie-dye', 'Embroidered', 'Self-design', 'Bandhani', 'Camouflage'] },
  fabric: { label: 'Fabric', options: ['Cotton', 'Linen', 'Rayon / Viscose', 'Polyester', 'Silk', 'Georgette', 'Chiffon', 'Crepe', 'Denim', 'Wool', 'Knit / Jersey', 'Lycra blend', 'Satin', 'Velvet', 'Net', 'Lace', 'Organza', 'Chanderi', 'Muslin', 'Khadi', 'Modal', 'Fleece', 'Leather', 'Faux leather', 'Nylon', 'Other'] },
  care: { label: 'Wash care', options: ['Machine wash', 'Hand wash', 'Dry clean only'] },
  sleeve: { label: 'Sleeve', facet: 'Sleeve length', options: ['Sleeveless', 'Cap', 'Short', 'Elbow', 'Three-quarter', 'Long', 'Puff', 'Bell'] },
  neck: { label: 'Neck', options: ['Round', 'V-neck', 'Collar', 'Mandarin', 'Square', 'Sweetheart', 'Boat', 'High neck', 'Halter', 'Off-shoulder', 'Keyhole', 'Cowl', 'Hooded', 'Polo', 'Notched / lapel', 'Strapless'] },
  topLength: { label: 'Length', facet: 'Top length', options: ['Crop', 'Regular', 'Longline'] },
  fit: { label: 'Fit', options: ['Bodycon / skinny', 'Slim', 'Regular', 'Relaxed', 'Oversized'] },
  bottomStyle: { label: 'Style', facet: 'Bottom style', options: ['Skinny', 'Slim', 'Straight', 'Wide-leg', 'Bootcut', 'Flared', 'Mom', 'Boyfriend', 'Baggy', 'Jogger', 'Cargo', 'A-line', 'Pencil', 'Pleated'] },
  rise: { label: 'Rise', options: ['Low', 'Mid', 'High'] },
  bottomLength: { label: 'Length', facet: 'Bottom length', options: ['Shorts', 'Mini', 'Knee', 'Capri / 3/4', 'Cropped', 'Ankle', 'Full', 'Midi', 'Maxi'] },
  closure: { label: 'Closure', options: ['Button & zip', 'Elasticated', 'Drawstring', 'Side zip', 'Hook'] },
  dressLength: { label: 'Length', facet: 'Dress length', options: ['Mini', 'Above knee', 'Knee', 'Midi', 'Maxi'] },
  silhouette: { label: 'Silhouette', options: ['A-line', 'Bodycon', 'Fit & flare', 'Shift', 'Wrap', 'Slip', 'Sheath', 'Shirt dress', 'Tiered', 'Peplum', 'Empire', 'Mermaid'] },
  ethnicLength: { label: 'Length', facet: 'Ethnic length', options: ['Short (hip)', 'Thigh', 'Knee', 'Calf', 'Ankle / floor'] },
  ethnicStyle: { label: 'Style', facet: 'Ethnic style', options: ['Straight', 'A-line', 'Anarkali', 'Flared', 'Kaftan', 'Angrakha', 'Pathani', 'High-slit', 'Asymmetric', 'Front-slit'] },
  work: { label: 'Work', options: ['None', 'Embroidered', 'Chikankari', 'Zari', 'Sequins', 'Mirror work', 'Gota patti', 'Block print', 'Bandhani', 'Mukaish', 'Thread work', 'Lace'] },
  setContents: { label: 'Set includes', options: ['Single piece', 'With bottom', 'With dupatta', 'Bottom + dupatta'] },
  stitching: { label: 'Stitching', options: ['Stitched', 'Unstitched', 'Semi-stitched'] },
  outerClosure: { label: 'Closure', facet: 'Jacket closure', options: ['Zip', 'Button', 'Open front', 'Snap', 'Belted'] },
  hood: { label: 'Hood', options: ['Hooded', 'No hood'] },
  padding: { label: 'Padding', options: ['Padded', 'Lightly padded', 'Non-padded'] },
  wiring: { label: 'Wiring', options: ['Wired', 'Non-wired'] },
  coverage: { label: 'Coverage', options: ['Full', 'Medium', 'Demi', 'Low'] },
  heelType: { label: 'Heel', options: ['Flat', 'Block', 'Stiletto', 'Wedge', 'Kitten', 'Platform', 'Cone'] },
  heelHeight: { label: 'Heel height', options: ['Flat', 'Low (under 2")', 'Medium (2–3")', 'High (over 3")'] },
  footClosure: { label: 'Closure', facet: 'Footwear closure', options: ['Slip-on', 'Laces', 'Velcro', 'Buckle', 'Zip', 'Ankle strap'] },
  toe: { label: 'Toe', options: ['Open toe', 'Closed toe', 'Peep toe', 'Pointed'] },
  material: { label: 'Material', options: ['Leather', 'Faux leather', 'Canvas', 'Fabric', 'Suede', 'Rubber', 'Metal', 'Gold', 'Silver', 'Oxidised', 'Artificial', 'Plastic', 'Other'] },
};

const OCCASIONS = ['Casual', 'Office', 'Formal', 'Party', 'Festive', 'Wedding', 'Puja / traditional', 'Date', 'Travel', 'Beach', 'Lounge / home', 'Sleep', 'Gym / sports'];
const SEASONS = ['Summer', 'Monsoon', 'Winter', 'All season'];

const SZ_ALPHA = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', 'Free size'];
const SZ_WAIST = ['24', '26', '28', '30', '32', '34', '36', '38', '40'];
const SZ_BRA = ['30B', '32B', '32C', '34B', '34C', '34D', '36B', '36C', '36D', '38C', '38D'];
const SZ_SHOE = ['UK 3', 'UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'];
const APPAREL = ['pattern', 'fabric', 'care'];

// wash: default number of wears before an item needs washing (0 = never automatic)
const GROUPS = [
  { key: 'top', label: 'Topwear', emoji: '👚', types: ['T-shirt', 'Top', 'Shirt', 'Crop top', 'Tank top', 'Camisole', 'Tunic', 'Bodysuit', 'Polo', 'Sweatshirt', 'Hoodie', 'Sweater', 'Corset'], attrs: ['sleeve', 'neck', 'topLength', 'fit', ...APPAREL], measures: ['length', 'chest', 'shoulder', 'sleeve', 'waist'], wash: 1, washByType: { Shirt: 2, Sweatshirt: 3, Hoodie: 3, Sweater: 4 }, sizes: SZ_ALPHA },
  { key: 'bottom', label: 'Bottomwear', emoji: '👖', types: ['Jeans', 'Trousers', 'Leggings', 'Jeggings', 'Treggings', 'Joggers', 'Track pants', 'Cargo pants', 'Shorts', 'Skirt', 'Palazzo', 'Culottes'], attrs: ['bottomStyle', 'rise', 'bottomLength', 'closure', 'fit', ...APPAREL], measures: ['waist', 'hip', 'outseam', 'inseam', 'rise', 'thigh'], wash: 2, washByType: { Jeans: 5, Trousers: 3, Leggings: 1, 'Cargo pants': 4, Skirt: 3 }, sizes: [...SZ_ALPHA, ...SZ_WAIST] },
  { key: 'dress', label: 'Dresses & jumpsuits', emoji: '👗', types: ['Dress', 'Maxi dress', 'Shirt dress', 'Gown', 'Jumpsuit', 'Playsuit', 'Dungarees'], attrs: ['dressLength', 'silhouette', 'sleeve', 'neck', 'fit', ...APPAREL], measures: ['length', 'chest', 'waist', 'hip', 'shoulder', 'sleeve'], wash: 1, washByType: { Gown: 3, Dungarees: 3 }, sizes: SZ_ALPHA },
  { key: 'coord', label: 'Co-ord sets', emoji: '🧩', types: ['Co-ord set', 'Shirt & trouser set', 'Top & skirt set', 'Tracksuit'], attrs: ['sleeve', 'neck', 'bottomStyle', 'fit', ...APPAREL], measures: ['length', 'chest', 'waist', 'outseam'], wash: 1, sizes: SZ_ALPHA },
  { key: 'ethnic', label: 'Ethnic wear', emoji: '🪷', types: ['Kurti', 'Kurta', 'Kurta set', 'Salwar suit', 'Anarkali', 'Dress material (unstitched)', 'Saree', 'Blouse', 'Lehenga', 'Dupatta', 'Salwar', 'Churidar', 'Patiala', 'Sharara', 'Gharara', 'Ethnic skirt', 'Ethnic jacket', 'Nehru jacket', 'Sherwani', 'Dhoti'], attrs: ['ethnicLength', 'ethnicStyle', 'sleeve', 'neck', 'work', 'setContents', 'stitching', ...APPAREL], measures: ['length', 'chest', 'waist', 'hip', 'shoulder', 'sleeve', 'bottomLength'], wash: 2, washByType: { Lehenga: 4, Sherwani: 4, Dupatta: 3, 'Ethnic jacket': 6, 'Nehru jacket': 6, 'Dress material (unstitched)': 0 }, sizes: SZ_ALPHA },
  { key: 'outer', label: 'Jackets & layers', emoji: '🧥', types: ['Jacket', 'Denim jacket', 'Leather jacket', 'Bomber jacket', 'Puffer jacket', 'Blazer', 'Coat', 'Trench coat', 'Shrug', 'Cardigan', 'Shacket', 'Waistcoat', 'Windcheater', 'Gilet'], attrs: ['sleeve', 'outerClosure', 'topLength', 'fit', 'hood', ...APPAREL], measures: ['length', 'chest', 'shoulder', 'sleeve'], wash: 8, washByType: { Shrug: 3, Cardigan: 4, Shacket: 4 }, sizes: SZ_ALPHA },
  { key: 'lingerie', label: 'Lingerie & innerwear', emoji: '🩱', types: ['Bra', 'Bralette', 'Sports bra', 'Panty', 'Lingerie set', 'Shapewear', 'Slip', 'Camisole', 'Thermal top', 'Thermal bottom', 'Vest', 'Socks', 'Nipple covers'], attrs: ['padding', 'wiring', 'coverage', ...APPAREL], measures: [], wash: 1, washByType: { Bra: 2, Shapewear: 2 }, sizes: [...SZ_ALPHA, ...SZ_BRA] },
  { key: 'lounge', label: 'Sleep & lounge', emoji: '🌙', types: ['Night suit', 'Night dress', 'Pyjama', 'Lounge pants', 'Lounge set', 'Shorts (lounge)', 'Robe'], attrs: ['sleeve', 'fit', ...APPAREL], measures: ['length', 'waist'], wash: 3, sizes: SZ_ALPHA },
  { key: 'active', label: 'Activewear', emoji: '🏃', types: ['Sports T-shirt', 'Sports bra', 'Tights', 'Track pants', 'Track jacket', 'Sports shorts', 'Swimwear'], attrs: ['sleeve', 'fit', ...APPAREL], measures: ['length', 'chest', 'waist', 'inseam'], wash: 1, washByType: { 'Track jacket': 4 }, sizes: SZ_ALPHA },
  { key: 'foot', label: 'Footwear', emoji: '👠', types: ['Heels', 'Flats', 'Ballerinas', 'Sandals', 'Sneakers', 'Casual shoes', 'Formal shoes', 'Loafers', 'Boots', 'Juttis / Mojaris', 'Kolhapuris', 'Wedges', 'Mules', 'Sports shoes', 'Slippers / Flip-flops'], attrs: ['heelType', 'heelHeight', 'footClosure', 'toe', 'material'], measures: ['heel', 'footLength'], wash: 0, sizes: SZ_SHOE },
  { key: 'acc', label: 'Accessories', emoji: '👜', types: ['Handbag', 'Shoulder bag', 'Tote bag', 'Sling bag', 'Clutch', 'Backpack', 'Wallet', 'Belt', 'Watch', 'Earrings', 'Necklace', 'Bangles', 'Bracelet', 'Ring', 'Jewellery set', 'Sunglasses', 'Scarf / Stole', 'Cap / Hat', 'Hair accessory', 'Tie'], attrs: ['material'], measures: [], wash: 0, sizes: ['Free size'] },
  { key: 'other', label: 'Other', emoji: '📦', types: [], attrs: [...APPAREL], measures: ['length', 'chest', 'waist'], wash: 0, sizes: SZ_ALPHA },
];
const GROUP = Object.fromEntries(GROUPS.map(g => [g.key, g]));

function defaultWashEvery(groupKey, type) {
  const g = GROUP[groupKey];
  if (!g) return 0;
  if (type && g.washByType && type in g.washByType) return g.washByType[type];
  return g.wash;
}

// Garment measurements, always stored in cm.
const MEASURES = {
  length: { label: 'Length', tip: 'Highest point of the shoulder (next to the collar) straight down to the hem.' },
  chest: { label: 'Chest', tip: 'Lay flat, measure armpit to armpit, then double it.' },
  shoulder: { label: 'Shoulder', tip: 'Shoulder seam to shoulder seam, across the back.' },
  sleeve: { label: 'Sleeve', tip: 'Shoulder seam to the end of the sleeve.' },
  waist: { label: 'Waist', tip: 'Lay flat, measure across the waist (or waistband), then double it.' },
  hip: { label: 'Hip', tip: 'Lay flat, measure across the widest part below the waist, then double it.' },
  outseam: { label: 'Length', tip: 'Top of the waistband down the side seam to the bottom hem.' },
  inseam: { label: 'Inseam', tip: 'Crotch seam down the inner leg to the bottom hem.' },
  rise: { label: 'Rise', tip: 'Crotch seam up to the top of the waistband, at the front.' },
  thigh: { label: 'Thigh', tip: 'Lay flat, measure across the leg just below the crotch, then double it.' },
  bottomLength: { label: 'Bottom length', tip: 'For sets: length of the salwar / pant / skirt from waist to hem.' },
  heel: { label: 'Heel height', tip: 'Floor to the top of the heel at the back.' },
  footLength: { label: 'Insole length', tip: 'Inside the shoe, heel to toe.' },
};

const WASH_STATES = [
  { key: 'clean', label: 'Clean', short: 'Clean' },
  { key: 'worn', label: 'Worn, can re-wear', short: 'Worn' },
  { key: 'needs_wash', label: 'Needs wash', short: 'Needs wash' },
  { key: 'laundry', label: 'In wash / laundry', short: 'In wash' },
];
const WASH_LABEL = Object.fromEntries(WASH_STATES.map(s => [s.key, s.label]));

const SOURCES = [
  { key: 'online', label: 'Online' },
  { key: 'shop', label: 'Shop / market' },
  { key: 'tailor', label: 'Tailor-made' },
  { key: 'gift', label: 'Gift' },
  { key: 'other', label: 'Other' },
];

const RETIRE_REASONS = ['Torn / damaged', 'Stained', 'Faded / worn out', "Doesn't fit", "Don't like it anymore", 'Donated', 'Sold', 'Gave away', 'Lost', 'Other'];

const SITES = {
  'myntra.com': 'Myntra', 'myntr.it': 'Myntra', 'ajio.com': 'AJIO', 'ajio.me': 'AJIO', 'amazon.in': 'Amazon', 'amazon.com': 'Amazon', 'amzn.in': 'Amazon', 'amzn.to': 'Amazon',
  'flipkart.com': 'Flipkart', 'fkrt.it': 'Flipkart', 'dl.flipkart.com': 'Flipkart', 'nykaafashion.com': 'Nykaa Fashion', 'nykaa.com': 'Nykaa',
  'meesho.com': 'Meesho', 'tatacliq.com': 'Tata CLiQ', 'hm.com': 'H&M', 'www2.hm.com': 'H&M', 'zara.com': 'Zara', 'uniqlo.com': 'Uniqlo',
  'westside.com': 'Westside', 'libas.in': 'Libas', 'biba.in': 'Biba', 'wforwoman.com': 'W', 'fabindia.com': 'Fabindia', 'maxfashion.in': 'Max',
  'lifestylestores.com': 'Lifestyle', 'shoppersstop.com': 'Shoppers Stop', 'bewakoof.com': 'Bewakoof', 'snitch.co.in': 'Snitch', 'savana.com': 'Savana', 'newme.asia': 'NEWME',
  'urbanic.com': 'Urbanic', 'shein.in': 'Shein', 'puma.com': 'Puma', 'nike.com': 'Nike', 'adidas.co.in': 'Adidas', 'decathlon.in': 'Decathlon',
  'jaypore.com': 'Jaypore', 'globaldesi.in': 'Global Desi', 'aurelia.com': 'Aurelia', 'mangooutlet.in': 'Mango', 'shop.mango.com': 'Mango',
  'instagram.com': 'Instagram',
};
function siteFromUrl(url) {
  try {
    const host = new URL(url.trim()).hostname.replace(/^www\.|^m\./, '');
    if (SITES[host]) return SITES[host];
    const parts = host.split('.');
    for (let i = 1; i < parts.length - 1; i++) {
      const tail = parts.slice(i).join('.');
      if (SITES[tail]) return SITES[tail];
    }
    return host;
  } catch { return ''; }
}

return { defaultWashEvery, siteFromUrl, COLORS, COLOR_HEX, ATTRS, OCCASIONS, SEASONS, GROUPS, GROUP, MEASURES, WASH_STATES, WASH_LABEL, SOURCES, RETIRE_REASONS };
})();

// ---- js/db.js ----
__m['js/db.js'] = (() => {
// Thin IndexedDB wrapper. Everything is stored on this device only.
// Stores: items (garment records), photos (full-size images), thumbs (small images), kv (settings).

const DB_NAME = 'wardrobe';
const DB_VERSION = 1;
let dbPromise;

function open() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('items')) db.createObjectStore('items', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('photos')) db.createObjectStore('photos', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('thumbs')) db.createObjectStore('thumbs', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
      req.onblocked = () => reject(new Error('Close other tabs of this app and reload.'));
    });
  }
  return dbPromise;
}

function wrap(req) {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function done(tx) {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('Save was interrupted'));
  });
}

async function get(store, key) {
  const db = await open();
  return wrap(db.transaction(store).objectStore(store).get(key));
}

async function getAll(store) {
  const db = await open();
  return wrap(db.transaction(store).objectStore(store).getAll());
}

async function getAllKeys(store) {
  const db = await open();
  return wrap(db.transaction(store).objectStore(store).getAllKeys());
}

async function put(store, value, key) {
  const db = await open();
  const tx = db.transaction(store, 'readwrite');
  if (key === undefined) tx.objectStore(store).put(value);
  else tx.objectStore(store).put(value, key);
  return done(tx);
}

async function putMany(store, values) {
  const db = await open();
  const tx = db.transaction(store, 'readwrite');
  const os = tx.objectStore(store);
  for (const v of values) os.put(v);
  return done(tx);
}

async function del(store, key) {
  const db = await open();
  const tx = db.transaction(store, 'readwrite');
  tx.objectStore(store).delete(key);
  return done(tx);
}

async function delMany(store, keys) {
  const db = await open();
  const tx = db.transaction(store, 'readwrite');
  const os = tx.objectStore(store);
  for (const k of keys) os.delete(k);
  return done(tx);
}

async function clear(store) {
  const db = await open();
  const tx = db.transaction(store, 'readwrite');
  tx.objectStore(store).clear();
  return done(tx);
}

return { get, getAll, getAllKeys, put, putMany, del, delMany, clear };
})();

// ---- js/store.js ----
__m['js/store.js'] = (() => {
// App state, the item model, and every action that changes an item.
const db = __m['js/db.js'];
const { GROUP, GROUPS, ATTRS, WASH_LABEL, SOURCES, defaultWashEvery, siteFromUrl } = __m['js/taxonomy.js'];

const DEFAULT_SETTINGS = {
  unit: 'cm',
  customTypes: {},        // { groupKey: ['My type', ...] }
  lastBackupAt: 0,
  changesSinceBackup: 0,
};

const state = {
  items: [],
  settings: structuredClone(DEFAULT_SETTINGS),
  ui: { view: 'all', q: '', sort: 'recent', filters: {}, selecting: false, selected: new Set() },
};

async function load() {
  state.items = await db.getAll('items');
  state.items.forEach(normalize);
  const s = await db.get('kv', 'settings');
  state.settings = { ...structuredClone(DEFAULT_SETTINGS), ...(s || {}) };
}

async function saveSettings() {
  await db.put('kv', state.settings, 'settings');
}

// ---------- ids & dates ----------
function uid() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return 'id-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}
function todayISO(d = new Date()) {
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
function daysSince(iso) {
  if (!iso) return Infinity;
  const [y, m, d] = iso.split('-').map(Number);
  const then = new Date(y, m - 1, d);
  const now = new Date(); now.setHours(0, 0, 0, 0);
  return Math.round((now - then) / 86400000);
}

// ---------- item model ----------
function newItem(preset = {}) {
  const item = {
    id: uid(),
    createdAt: Date.now(),
    updatedAt: Date.now(),
    name: '',
    group: '',
    type: '',
    colors: [],
    attrs: {},
    occasions: [],
    seasons: [],
    brand: '',
    size: '',
    price: null,
    source: { mode: '', url: '', site: '', store: '', place: '', from: '', date: '' },
    measurements: {},
    location: '',
    photoIds: [],
    wears: 0,
    wearLog: [],
    lastWorn: '',
    washEvery: null,
    wash: { state: 'clean', since: 0, auto: false, sentAt: '', washedAt: '' },
    flags: { newTags: false, alter: false, alterNote: '', tailor: false, tailorName: '', tailorSince: '', repair: false, repairNote: '', lent: false, lentTo: '', lentSince: '' },
    favorite: false,
    status: 'active',
    retired: null,
    notes: '',
    ...preset,
  };
  return item;
}

// Fill in fields missing from older records so the rest of the app can rely on them.
function normalize(item) {
  const base = newItem();
  for (const k of Object.keys(base)) if (item[k] === undefined) item[k] = base[k];
  item.wash = { ...base.wash, ...item.wash };
  item.flags = { ...base.flags, ...item.flags };
  item.source = { ...base.source, ...item.source };
  return item;
}

function washEveryOf(item) {
  if (item.washEvery !== null && item.washEvery !== undefined && item.washEvery !== '') return Number(item.washEvery);
  return defaultWashEvery(item.group, item.type);
}

function displayName(item) {
  if (item.name && item.name.trim()) return item.name.trim();
  const parts = [];
  if (item.colors?.length) parts.push(item.colors.length > 1 ? item.colors.slice(0, 2).join(' & ') : item.colors[0]);
  const pat = item.attrs?.pattern;
  if (pat && pat !== 'Solid' && pat !== 'Self-design') parts.push(pat.toLowerCase());
  parts.push(item.type || GROUP[item.group]?.label || 'Item');
  const s = parts.join(' ');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function sourceLabel(item) {
  const s = item.source || {};
  if (s.mode === 'online') return s.site || siteFromUrl(s.url) || 'Online';
  if (s.mode === 'shop') return s.store || 'Shop';
  if (s.mode === 'tailor') return s.store ? `Tailor: ${s.store}` : 'Tailor-made';
  if (s.mode === 'gift') return 'Gift';
  if (s.mode === 'other') return 'Other';
  return '';
}

const isActive = i => i.status !== 'retired';
const isReady = i => isActive(i) && (i.wash.state === 'clean' || i.wash.state === 'worn') && !i.flags.tailor && !i.flags.lent;

// ---------- actions (mutate the item; caller saves) ----------
function addWear(item, date = todayISO()) {
  item.wears = (item.wears || 0) + 1;
  item.wearLog = [...(item.wearLog || []), date].sort();
  item.lastWorn = item.wearLog[item.wearLog.length - 1];
  const w = item.wash;
  w.since = (w.since || 0) + 1;
  const every = washEveryOf(item);
  if (w.state !== 'needs_wash' && w.state !== 'laundry') {
    if (every > 0 && w.since >= every) { w.state = 'needs_wash'; w.auto = true; }
    else w.state = 'worn';
  }
  item.flags.newTags = false;
}

function removeWear(item) {
  if (!(item.wears > 0)) return false;
  item.wears -= 1;
  if (item.wearLog?.length) {
    item.wearLog = item.wearLog.slice(0, -1);
    item.lastWorn = item.wearLog[item.wearLog.length - 1] || '';
  }
  const w = item.wash;
  if (w.since > 0) w.since -= 1;
  const every = washEveryOf(item);
  if (w.state === 'needs_wash' && w.auto && !(every > 0 && w.since >= every)) {
    w.state = w.since > 0 ? 'worn' : 'clean';
    w.auto = false;
  } else if (w.state === 'worn' && w.since === 0) {
    w.state = 'clean';
  }
  return true;
}

function setWash(item, st) {
  const w = item.wash;
  w.state = st;
  w.auto = false;
  if (st === 'clean') { w.since = 0; w.washedAt = todayISO(); w.sentAt = ''; }
  if (st === 'laundry') w.sentAt = todayISO();
  if (st === 'worn' && !w.since) w.since = 1;
}

function retire(item, reason, note = '') {
  item.status = 'retired';
  item.retired = { reason, note, date: todayISO() };
  state.ui.selected.delete(item.id);
}
function restore(item) {
  item.status = 'active';
  item.retired = null;
}

// ---------- persistence ----------
function markChanged() {
  state.settings.changesSinceBackup = (state.settings.changesSinceBackup || 0) + 1;
  saveSettings();
  askPersist();
}

let persistAsked = false;
async function askPersist() {
  if (persistAsked || !navigator.storage?.persist) return;
  persistAsked = true;
  try { await navigator.storage.persist(); } catch { /* not supported */ }
}

async function saveItem(item) {
  item.updatedAt = Date.now();
  await db.put('items', structuredClone(item));
  const idx = state.items.findIndex(i => i.id === item.id);
  if (idx >= 0) state.items[idx] = item; else state.items.push(item);
  markChanged();
}

async function saveItems(items) {
  const now = Date.now();
  items.forEach(i => { i.updatedAt = now; });
  await db.putMany('items', items.map(i => structuredClone(i)));
  for (const item of items) {
    const idx = state.items.findIndex(i => i.id === item.id);
    if (idx >= 0) state.items[idx] = item; else state.items.push(item);
  }
  markChanged();
}

async function deleteItem(id) {
  const item = byId(id);
  if (!item) return;
  await db.delMany('photos', item.photoIds);
  await db.delMany('thumbs', item.photoIds);
  item.photoIds.forEach(forgetPhotoUrls);
  await db.del('items', id);
  state.items = state.items.filter(i => i.id !== id);
  state.ui.selected.delete(id);
  markChanged();
}

function byId(id) { return state.items.find(i => i.id === id); }

// ---------- photos ----------
const thumbUrls = new Map();
const fullUrls = new Map();

async function savePhoto(id, itemId, full, thumb) {
  await db.put('photos', { id, itemId, type: full.type, data: await full.arrayBuffer() });
  await db.put('thumbs', { id, itemId, type: thumb.type, data: await thumb.arrayBuffer() });
}
async function deletePhotos(ids) {
  await db.delMany('photos', ids);
  await db.delMany('thumbs', ids);
  ids.forEach(forgetPhotoUrls);
}
function forgetPhotoUrls(id) {
  for (const m of [thumbUrls, fullUrls]) {
    if (m.has(id)) { URL.revokeObjectURL(m.get(id)); m.delete(id); }
  }
}
function cachedThumbUrl(id) { return thumbUrls.get(id); }
async function thumbUrl(id) {
  if (thumbUrls.has(id)) return thumbUrls.get(id);
  const rec = await db.get('thumbs', id);
  if (!rec) return null;
  const url = URL.createObjectURL(new Blob([rec.data], { type: rec.type || 'image/jpeg' }));
  thumbUrls.set(id, url);
  return url;
}
async function fullUrl(id) {
  if (fullUrls.has(id)) return fullUrls.get(id);
  const rec = await db.get('photos', id);
  if (!rec) return null;
  const url = URL.createObjectURL(new Blob([rec.data], { type: rec.type || 'image/jpeg' }));
  fullUrls.set(id, url);
  return url;
}
async function photoBlob(id) {
  const rec = await db.get('photos', id);
  return rec ? new Blob([rec.data], { type: rec.type || 'image/jpeg' }) : null;
}
function resetPhotoCache() {
  [...thumbUrls.keys(), ...fullUrls.keys()].forEach(forgetPhotoUrls);
}

// ---------- quick views, facets, search, sort ----------
const FORGOTTEN_DAYS = 60;
const VIEWS = [
  { key: 'all', label: 'All', test: isActive },
  { key: 'ready', label: 'Ready to wear', test: isReady },
  { key: 'needs_wash', label: 'Needs wash', test: i => isActive(i) && i.wash.state === 'needs_wash' },
  { key: 'laundry', label: 'In wash', test: i => isActive(i) && i.wash.state === 'laundry' },
  { key: 'worn', label: 'Worn', test: i => isActive(i) && i.wash.state === 'worn' },
  { key: 'new', label: 'New / tags on', test: i => isActive(i) && i.flags.newTags },
  { key: 'alter', label: 'Alteration & repair', test: i => isActive(i) && (i.flags.alter || i.flags.tailor || i.flags.repair) },
  { key: 'lent', label: 'Lent out', test: i => isActive(i) && i.flags.lent },
  { key: 'forgotten', label: `Not worn in ${FORGOTTEN_DAYS}+ days`, test: i => isReady(i) && isForgotten(i) },
  { key: 'fav', label: 'Favourites', test: i => isActive(i) && i.favorite },
  { key: 'retired', label: 'Retired', test: i => !isActive(i) },
];
function isForgotten(i) {
  if (i.lastWorn) return daysSince(i.lastWorn) >= FORGOTTEN_DAYS;
  return (Date.now() - i.createdAt) / 86400000 >= FORGOTTEN_DAYS;
}

function flagValues(i) {
  const out = [];
  if (i.flags.newTags) out.push('New / tags on');
  if (i.flags.alter) out.push('Needs alteration');
  if (i.flags.tailor) out.push('At tailor');
  if (i.flags.repair) out.push('Needs repair');
  if (i.flags.lent) out.push('Lent out');
  if (i.favorite) out.push('Favourite');
  return out;
}

const attrFacet = key => ({ key: 'a:' + key, label: ATTRS[key].facet || ATTRS[key].label, get: i => i.attrs?.[key] ? [i.attrs[key]] : [], order: ATTRS[key].options });

const FACETS = [
  { key: 'wash', label: 'Wash status', get: i => [WASH_LABEL[i.wash.state]] },
  { key: 'flags', label: 'Flags', get: flagValues },
  { key: 'group', label: 'Category', get: i => i.group ? [GROUP[i.group]?.label || i.group] : [], order: GROUPS.map(g => g.label) },
  { key: 'type', label: 'Type', get: i => i.type ? [i.type] : [] },
  { key: 'colors', label: 'Colour', get: i => i.colors || [] },
  { key: 'occasions', label: 'Occasion', get: i => i.occasions || [] },
  { key: 'seasons', label: 'Season', get: i => i.seasons || [] },
  attrFacet('pattern'), attrFacet('fabric'), attrFacet('fit'), attrFacet('sleeve'), attrFacet('neck'),
  attrFacet('topLength'), attrFacet('bottomStyle'), attrFacet('rise'), attrFacet('bottomLength'),
  attrFacet('dressLength'), attrFacet('silhouette'), attrFacet('ethnicLength'), attrFacet('ethnicStyle'),
  attrFacet('work'), attrFacet('stitching'), attrFacet('outerClosure'), attrFacet('padding'), attrFacet('wiring'),
  attrFacet('heelType'), attrFacet('heelHeight'), attrFacet('material'), attrFacet('care'),
  { key: 'brand', label: 'Brand', get: i => i.brand ? [i.brand.trim()] : [] },
  { key: 'size', label: 'Size', get: i => i.size ? [i.size.trim()] : [] },
  { key: 'location', label: 'Location', get: i => i.location ? [i.location.trim()] : [] },
  { key: 'source', label: 'Bought from', get: i => { const s = sourceLabel(i); return s ? [s] : []; } },
  { key: 'sourceMode', label: 'Bought how', get: i => { const m = SOURCES.find(s => s.key === i.source?.mode); return m ? [m.label] : []; } },
];
const FACET = Object.fromEntries(FACETS.map(f => [f.key, f]));

function haystack(i) {
  return [
    displayName(i), i.type, GROUP[i.group]?.label, i.brand, i.size, i.location, sourceLabel(i), i.source?.place, i.source?.from,
    ...(i.colors || []), ...(i.occasions || []), ...(i.seasons || []), ...Object.values(i.attrs || {}), i.notes,
    i.flags.alterNote, i.flags.repairNote, i.flags.lentTo, i.flags.tailorName, WASH_LABEL[i.wash.state],
  ].filter(Boolean).join(' ').toLowerCase();
}

function matchesQuery(i, q) {
  if (!q) return true;
  const hay = haystack(i);
  return q.toLowerCase().split(/\s+/).filter(Boolean).every(t => hay.includes(t));
}

function matchesFilters(i, filters, skipKey) {
  for (const [key, set] of Object.entries(filters)) {
    if (key === skipKey || !set || set.size === 0) continue;
    const vals = FACET[key]?.get(i) || [];
    if (!vals.some(v => set.has(v))) return false;
  }
  return true;
}

function viewItems(viewKey = state.ui.view) {
  const v = VIEWS.find(x => x.key === viewKey) || VIEWS[0];
  return state.items.filter(v.test);
}

function results() {
  const { q, filters, sort } = state.ui;
  const list = viewItems().filter(i => matchesQuery(i, q) && matchesFilters(i, filters));
  return sortItems(list, sort);
}

const SORTS = [
  { key: 'recent', label: 'Recently added' },
  { key: 'worn_recent', label: 'Recently worn' },
  { key: 'worn_oldest', label: 'Not worn for longest' },
  { key: 'most_worn', label: 'Most worn' },
  { key: 'least_worn', label: 'Least worn' },
  { key: 'name', label: 'Name A–Z' },
  { key: 'price_high', label: 'Price: high to low' },
  { key: 'cpw', label: 'Cost per wear: high to low' },
];

function costPerWear(i) {
  if (!(i.price > 0)) return null;
  return i.price / Math.max(1, i.wears || 0);
}

function sortItems(list, sort) {
  const by = {
    recent: (a, b) => b.createdAt - a.createdAt,
    worn_recent: (a, b) => (b.lastWorn || '').localeCompare(a.lastWorn || '') || b.createdAt - a.createdAt,
    worn_oldest: (a, b) => (a.lastWorn || '0').localeCompare(b.lastWorn || '0') || a.createdAt - b.createdAt,
    most_worn: (a, b) => (b.wears || 0) - (a.wears || 0),
    least_worn: (a, b) => (a.wears || 0) - (b.wears || 0),
    name: (a, b) => displayName(a).localeCompare(displayName(b)),
    price_high: (a, b) => (b.price || 0) - (a.price || 0),
    cpw: (a, b) => (costPerWear(b) || 0) - (costPerWear(a) || 0),
  }[sort] || ((a, b) => b.createdAt - a.createdAt);
  return [...list].sort(by);
}

// Values and counts for one facet, given every other active filter (like Myntra's sidebar).
function facetCounts(facetKey) {
  const f = FACET[facetKey];
  const { q, filters } = state.ui;
  const base = viewItems().filter(i => matchesQuery(i, q) && matchesFilters(i, filters, facetKey));
  const counts = new Map();
  for (const i of base) for (const v of f.get(i)) counts.set(v, (counts.get(v) || 0) + 1);
  // keep selected values visible even when their count drops to 0
  for (const v of filters[facetKey] || []) if (!counts.has(v)) counts.set(v, 0);
  let entries = [...counts.entries()];
  if (f.order) entries.sort((a, b) => idx(f.order, a[0]) - idx(f.order, b[0]));
  else entries.sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])));
  return entries;
}
const idx = (arr, v) => { const n = arr.indexOf(v); return n < 0 ? 999 : n; };

function activeFilterCount() {
  return Object.values(state.ui.filters).reduce((n, s) => n + (s?.size || 0), 0);
}

// Distinct values already used (for autocomplete).
function distinct(getter) {
  const set = new Map();
  for (const i of state.items) {
    const v = (getter(i) || '').trim();
    if (v) set.set(v.toLowerCase(), v);
  }
  return [...set.values()].sort((a, b) => a.localeCompare(b));
}

function typesFor(groupKey) {
  const g = GROUP[groupKey];
  const custom = state.settings.customTypes?.[groupKey] || [];
  return [...(g?.types || []), ...custom.filter(t => !(g?.types || []).includes(t))];
}

return { load, saveSettings, uid, todayISO, daysSince, newItem, normalize, washEveryOf, displayName, sourceLabel, addWear, removeWear, setWash, retire, restore, saveItem, saveItems, deleteItem, byId, savePhoto, deletePhotos, cachedThumbUrl, thumbUrl, fullUrl, photoBlob, resetPhotoCache, isForgotten, matchesQuery, matchesFilters, viewItems, results, costPerWear, sortItems, facetCounts, activeFilterCount, distinct, typesFor, DEFAULT_SETTINGS, state, isActive, isReady, VIEWS, FACETS, FACET, SORTS };
})();

// ---- js/ui.js ----
__m['js/ui.js'] = (() => {
// Small UI toolkit: element builder, icons, sheets, dialogs, toasts, chips, formatters, navigation.
const { thumbUrl, cachedThumbUrl } = __m['js/store.js'];
const { GROUP, COLOR_HEX } = __m['js/taxonomy.js'];

// ---------- element builder (text is always inserted as text, never as HTML) ----------
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  if (props) {
    for (const [k, v] of Object.entries(props)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (k === 'dataset') Object.assign(el.dataset, v);
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === 'value' || k === 'checked' || k === 'selected') el[k] = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
  }
  append(el, kids);
  return el;
}
// Append children, skipping null/false (native append would print "null").
function mount(el, ...kids) { append(el, kids); return el; }
function append(el, kids) {
  for (const k of kids.flat(Infinity)) {
    if (k === null || k === undefined || k === false) continue;
    el.append(k instanceof Node ? k : String(k));
  }
}

// ---------- icons (drawn for this app) ----------
const P = {
  search: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/>',
  filter: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  sort: '<path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  more: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  camera: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l2-3h4l2 3"/><circle cx="12" cy="13.5" r="3.5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
  hanger: '<path d="M10 5.5a2 2 0 1 1 2 2v2"/><path d="M12 9.5 3.6 15.6a1.4 1.4 0 0 0 .8 2.5h15.2a1.4 1.4 0 0 0 .8-2.5L12 9.5z"/>',
  washer: '<rect x="4" y="3" width="16" height="18" rx="2.5"/><circle cx="12" cy="13" r="4.5"/><path d="M7.5 6.5h2"/>',
  chart: '<path d="M4 20V11M10 20V5M16 20v-6M3 20h18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.2"/>',
  scissors: '<circle cx="6" cy="6.5" r="2.5"/><circle cx="6" cy="17.5" r="2.5"/><path d="M8 8.2 20 18M8 15.8 20 6"/>',
  trash: '<path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13"/>',
  archive: '<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
  share: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
  download: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  upload: '<path d="M12 16V5M7 9.5l5-5 5 5M5 20h14"/>',
  tag: '<path d="M20.5 13 13 20.5 3.5 11V3.5H11z"/><circle cx="7.5" cy="7.5" r="1.4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  restore: '<path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v4h4"/>',
  box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
  ruler: '<rect x="2.5" y="8" width="19" height="8" rx="1.5"/><path d="M6.5 8v3M10.5 8v4M14.5 8v3M18.5 8v4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
};
function icon(name, size = 20, cls = '') {
  const span = document.createElement('span');
  span.className = 'ic ' + cls;
  span.setAttribute('aria-hidden', 'true');
  span.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[name] || ''}</svg>`;
  return span;
}

// ---------- navigation ----------
let leaveGuard = null;   // () => true if it is fine to leave the current screen
let pushes = 0;
function setLeaveGuard(fn) { leaveGuard = fn; }
function canLeave() {
  if (!leaveGuard) return true;
  if (leaveGuard()) { leaveGuard = null; return true; }
  return false;
}
function navigate(hash, { replace = false } = {}) {
  if (!canLeave()) return;
  if (replace) {
    history.replaceState(null, '', hash);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    pushes++;
    location.hash = hash;
  }
}
// Ask the app shell to redraw the current screen (keeps scroll position).
function refresh() { window.dispatchEvent(new Event('app:refresh')); }

function goBack(fallback = '#/') {
  if (!canLeave()) return;
  if (pushes > 0) { pushes--; history.back(); }
  else navigate(fallback, { replace: true });
}

// ---------- sheets & dialogs ----------
function openSheet({ title, body, footer, onClose, tall = false }) {
  const overlay = h('div', { class: 'sheet-overlay' });
  const closeBtn = h('button', { class: 'icon-btn', 'aria-label': 'Close', type: 'button' }, icon('x'));
  const panel = h('div', { class: 'sheet' + (tall ? ' tall' : ''), role: 'dialog', 'aria-modal': 'true', 'aria-label': title || 'Dialog' },
    h('div', { class: 'sheet-head' }, h('h2', {}, title || ''), closeBtn),
    h('div', { class: 'sheet-body' }, body),
    footer ? h('div', { class: 'sheet-foot' }, footer) : null);
  overlay.append(panel);
  document.body.append(overlay);
  document.body.classList.add('no-scroll');
  requestAnimationFrame(() => overlay.classList.add('open'));
  let closed = false;
  const onKey = e => { if (e.key === 'Escape') close(); };
  function close() {
    if (closed) return;
    closed = true;
    overlay.classList.remove('open');
    document.removeEventListener('keydown', onKey);
    setTimeout(() => {
      overlay.remove();
      if (!document.querySelector('.sheet-overlay')) document.body.classList.remove('no-scroll');
    }, 220);
    onClose && onClose();
  }
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', onKey);
  return { close, panel };
}

function confirmDialog(message, { title = 'Are you sure?', ok = 'OK', cancel = 'Cancel', danger = false } = {}) {
  return new Promise(resolve => {
    let answer = false;
    const s = openSheet({
      title,
      body: h('p', { class: 'dialog-text' }, message),
      footer: [
        h('button', { class: 'btn', type: 'button', onclick: () => s.close() }, cancel),
        h('button', { class: 'btn ' + (danger ? 'danger' : 'primary'), type: 'button', onclick: () => { answer = true; s.close(); } }, ok),
      ],
      onClose: () => resolve(answer),
    });
  });
}

function choose(title, options, { message } = {}) {
  return new Promise(resolve => {
    let answer = null;
    const s = openSheet({
      title,
      body: h('div', { class: 'choice-list' },
        message ? h('p', { class: 'dialog-text' }, message) : null,
        options.map(o => h('button', {
          class: 'choice' + (o.danger ? ' danger' : ''), type: 'button',
          onclick: () => { answer = o.value; s.close(); },
        }, o.icon ? icon(o.icon) : null, h('span', { class: 'choice-text' }, h('span', {}, o.label), o.hint ? h('small', {}, o.hint) : null)))),
      onClose: () => resolve(answer),
    });
  });
}

function askText({ title, label, value = '', placeholder = '', suggestions = [], ok = 'Save', type = 'text', multiline = false }) {
  return new Promise(resolve => {
    let answer = null;
    const listId = 'dl-' + Math.random().toString(36).slice(2);
    const input = multiline
      ? h('textarea', { class: 'input', rows: 3, placeholder, value })
      : h('input', { class: 'input', type, placeholder, value, list: suggestions.length ? listId : null, enterkeyhint: 'done' });
    const submit = () => { answer = input.value.trim(); s.close(); };
    if (!multiline) input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    const s = openSheet({
      title,
      body: h('label', { class: 'field' }, label ? h('span', { class: 'field-label' }, label) : null, input,
        suggestions.length ? h('datalist', { id: listId }, suggestions.map(v => h('option', { value: v }))) : null,
        suggestions.length ? h('div', { class: 'chips wrap mt8' }, suggestions.slice(0, 12).map(v =>
          h('button', { class: 'chip', type: 'button', onclick: () => { input.value = v; input.focus(); } }, v))) : null),
      footer: [
        h('button', { class: 'btn', type: 'button', onclick: () => s.close() }, 'Cancel'),
        h('button', { class: 'btn primary', type: 'button', onclick: submit }, ok),
      ],
      onClose: () => resolve(answer),
    });
    setTimeout(() => input.focus(), 250);
  });
}

// ---------- toast ----------
let toastTimer;
function toast(message, { action, onAction, duration = 4000 } = {}) {
  document.querySelector('.toast')?.remove();
  clearTimeout(toastTimer);
  const el = h('div', { class: 'toast', role: 'status' }, h('span', {}, message),
    action ? h('button', { class: 'toast-btn', type: 'button', onclick: () => { el.remove(); onAction && onAction(); } }, action) : null);
  document.body.append(el);
  requestAnimationFrame(() => el.classList.add('show'));
  toastTimer = setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 250); }, duration);
}

// ---------- chips ----------
// Single or multi-select chip row. `selected` is a value (single) or array (multi).
function chipGroup({ options, selected, multi = false, onChange, swatches = false, wrap = true, allowNone = true }) {
  let current = multi ? new Set(selected || []) : (selected ?? null);
  const box = h('div', { class: 'chips' + (wrap ? ' wrap' : ' scroll') });
  const buttons = new Map();
  for (const opt of options) {
    const value = typeof opt === 'string' ? opt : opt.value;
    const label = typeof opt === 'string' ? opt : opt.label;
    const b = h('button', { class: 'chip', type: 'button', 'aria-pressed': 'false' },
      swatches ? swatch(value) : null, label);
    b.addEventListener('click', () => {
      if (multi) { current.has(value) ? current.delete(value) : current.add(value); }
      else if (current === value) { if (!allowNone) return; current = null; }
      else current = value;
      paint();
      onChange && onChange(multi ? [...current] : current);
    });
    buttons.set(value, b);
    box.append(b);
  }
  function paint() {
    for (const [v, b] of buttons) {
      const on = multi ? current.has(v) : current === v;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }
  paint();
  box.setValue = v => { current = multi ? new Set(v || []) : v; paint(); };
  return box;
}

function swatch(colorName) {
  const hex = COLOR_HEX[colorName];
  const s = h('span', { class: 'swatch' + (hex ? '' : ' multi') });
  if (hex) s.style.background = hex;
  return s;
}

// ---------- photos ----------
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { io.unobserve(e.target); loadThumb(e.target); }
  }, { rootMargin: '400px' })
  : null;
async function loadThumb(img) {
  const url = await thumbUrl(img.dataset.pid);
  if (url) img.src = url;
}
function thumbEl(item, cls = 'thumb', photoId) {
  const pid = photoId || item.photoIds?.[0];
  if (!pid) return h('div', { class: cls + ' ph-empty' }, h('span', {}, GROUP[item.group]?.emoji || '👕'));
  const img = h('img', { class: cls, alt: '', decoding: 'async' });
  const cached = cachedThumbUrl(pid);
  if (cached) img.src = cached;
  else { img.dataset.pid = pid; io ? io.observe(img) : loadThumb(img); }
  return img;
}

// ---------- formatters ----------
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function fmtDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
function relDays(iso) {
  if (!iso) return 'never';
  const [y, m, d] = iso.split('-').map(Number);
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const days = Math.round((now - new Date(y, m - 1, d)) / 86400000);
  if (days <= 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 14) return `${days} days ago`;
  if (days < 60) return `${Math.round(days / 7)} weeks ago`;
  if (days < 365) return `${Math.round(days / 30)} months ago`;
  const yrs = Math.round(days / 365);
  return yrs === 1 ? '1 year ago' : `${yrs} years ago`;
}
const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
function money(n) { return n || n === 0 ? inr.format(n) : ''; }

function fromCm(cm, unit) {
  if (cm === null || cm === undefined || cm === '') return '';
  const v = unit === 'in' ? cm / 2.54 : cm;
  return String(Math.round(v * 10) / 10);
}
function toCm(v, unit) {
  if (v === '' || v === null || v === undefined) return null;
  const n = parseFloat(String(v).replace(',', '.'));
  if (!isFinite(n)) return null;
  return Math.round((unit === 'in' ? n * 2.54 : n) * 10) / 10;
}
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

return { h, mount, icon, setLeaveGuard, canLeave, navigate, refresh, goBack, openSheet, confirmDialog, choose, askText, toast, chipGroup, swatch, thumbEl, fmtDate, relDays, money, fromCm, toCm, plural };
})();

// ---- js/images.js ----
__m['js/images.js'] = (() => {
// Photo processing on the device: shrink, make a thumbnail, and guess the main colours.
const { COLORS } = __m['js/taxonomy.js'];

const FULL_MAX = 1600;
const THUMB_MAX = 480;

async function processPhoto(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const full = await toJpeg(img, FULL_MAX, 0.85);
    const thumb = await toJpeg(img, THUMB_MAX, 0.8);
    let colors = [];
    try { colors = suggestColors(img); } catch { /* colour guess is optional */ }
    return { full, thumb, colors };
  } finally {
    URL.revokeObjectURL(url);
  }
}

function toJpeg(img, max, quality) {
  const w0 = img.naturalWidth, h0 = img.naturalHeight;
  const s = Math.min(1, max / Math.max(w0, h0));
  const w = Math.max(1, Math.round(w0 * s)), h = Math.max(1, Math.round(h0 * s));
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);
  return new Promise((resolve, reject) =>
    c.toBlob(b => (b ? resolve(b) : reject(new Error('Could not read this photo'))), 'image/jpeg', quality));
}

// ---- colour suggestion ----
const PALETTE = COLORS.filter(([, hex]) => hex).map(([name, hex]) => ({ name, lab: rgbToLab(hexToRgb(hex)) }));

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToLab([r, g, b]) {
  const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const R = lin(r), G = lin(g), B = lin(b);
  const f = t => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const x = f((R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047);
  const y = f(R * 0.2126 + G * 0.7152 + B * 0.0722);
  const z = f((R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
const cache = new Map();
function nearest(r, g, b) {
  const key = (r >> 3) << 10 | (g >> 3) << 5 | (b >> 3);
  if (cache.has(key)) return cache.get(key);
  const lab = rgbToLab([r, g, b]);
  let best = 0, bd = Infinity;
  PALETTE.forEach((p, i) => {
    const d = (lab[0] - p.lab[0]) ** 2 + (lab[1] - p.lab[1]) ** 2 + (lab[2] - p.lab[2]) ** 2;
    if (d < bd) { bd = d; best = i; }
  });
  cache.set(key, best);
  return best;
}

// Returns up to 2 colour names. The border of the photo is treated as background and
// down-weighted, so a garment on a bedsheet is not named after the bedsheet.
function suggestColors(img) {
  const N = 64;
  const c = document.createElement('canvas');
  c.width = N; c.height = N;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, N, N);
  const { data } = ctx.getImageData(0, 0, N, N);
  const border = new Map(), center = new Map();
  let borderTotal = 0, centerTotal = 0;
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const o = (y * N + x) * 4;
      const p = nearest(data[o], data[o + 1], data[o + 2]);
      const edge = x < 5 || y < 5 || x >= N - 5 || y >= N - 5;
      const inCenter = x > N * 0.2 && x < N * 0.8 && y > N * 0.15 && y < N * 0.85;
      if (edge) { border.set(p, (border.get(p) || 0) + 1); borderTotal++; }
      if (inCenter) { center.set(p, (center.get(p) || 0) + 1); centerTotal++; }
    }
  }
  const bg = [...border.entries()].sort((a, b) => b[1] - a[1])[0];
  const bgIdx = bg && bg[1] / borderTotal > 0.45 ? bg[0] : -1;
  const ranked = [...center.entries()].sort((a, b) => b[1] - a[1]);
  const bgShare = bgIdx >= 0 ? (center.get(bgIdx) || 0) / centerTotal : 0;
  const pool = ranked.filter(([i]) => !(i === bgIdx && bgShare < 0.7));
  const total = pool.reduce((s, [, n]) => s + n, 0) || 1;
  return pool.filter(([, n]) => n / total >= 0.15).slice(0, 2).map(([i]) => PALETTE[i].name);
}

return { processPhoto, suggestColors };
})();

// ---- js/zip.js ----
__m['js/zip.js'] = (() => {
// Minimal ZIP writer/reader for backups (no compression: photos are already JPEG).

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(u8) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < u8.length; i++) c = CRC_TABLE[(c ^ u8[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}

function dosDateTime(d) {
  return {
    time: (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1),
    date: ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate(),
  };
}

// files: [{ name: string, data: Uint8Array }]
function makeZip(files) {
  const enc = new TextEncoder();
  const { time, date } = dosDateTime(new Date());
  const parts = [], central = [];
  let offset = 0;
  for (const f of files) {
    const name = enc.encode(f.name);
    const data = f.data;
    const crc = crc32(data);
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true);
    lh.setUint16(4, 20, true);
    lh.setUint16(6, 0x0800, true);
    lh.setUint16(8, 0, true);
    lh.setUint16(10, time, true);
    lh.setUint16(12, date, true);
    lh.setUint32(14, crc, true);
    lh.setUint32(18, data.length, true);
    lh.setUint32(22, data.length, true);
    lh.setUint16(26, name.length, true);
    lh.setUint16(28, 0, true);
    parts.push(lh.buffer, name, data);

    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true);
    ch.setUint16(4, 20, true);
    ch.setUint16(6, 20, true);
    ch.setUint16(8, 0x0800, true);
    ch.setUint16(10, 0, true);
    ch.setUint16(12, time, true);
    ch.setUint16(14, date, true);
    ch.setUint32(16, crc, true);
    ch.setUint32(20, data.length, true);
    ch.setUint32(24, data.length, true);
    ch.setUint16(28, name.length, true);
    ch.setUint32(42, offset, true);
    central.push(ch.buffer, name);
    offset += 30 + name.length + data.length;
  }
  const cdSize = central.reduce((s, p) => s + p.byteLength, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, cdSize, true);
  end.setUint32(16, offset, true);
  return new Blob([...parts, ...central, end.buffer], { type: 'application/zip' });
}

async function readZip(blob) {
  const size = blob.size;
  const tailLen = Math.min(size, 65557);
  const tail = new DataView(await blob.slice(size - tailLen).arrayBuffer());
  let eocd = -1;
  for (let i = tailLen - 22; i >= 0; i--) {
    if (tail.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('This is not a wardrobe backup file.');
  const count = tail.getUint16(eocd + 10, true);
  const cdSize = tail.getUint32(eocd + 12, true);
  const cdOff = tail.getUint32(eocd + 16, true);
  const cdBuf = await blob.slice(cdOff, cdOff + cdSize).arrayBuffer();
  const cd = new DataView(cdBuf);
  const dec = new TextDecoder();
  const entries = new Map();
  let p = 0;
  for (let n = 0; n < count; n++) {
    if (cd.getUint32(p, true) !== 0x02014b50) throw new Error('The backup file is damaged.');
    const method = cd.getUint16(p + 10, true);
    const csize = cd.getUint32(p + 20, true);
    const nlen = cd.getUint16(p + 28, true);
    const elen = cd.getUint16(p + 30, true);
    const clen = cd.getUint16(p + 32, true);
    const loff = cd.getUint32(p + 42, true);
    const name = dec.decode(new Uint8Array(cdBuf, p + 46, nlen));
    entries.set(name, { method, csize, loff });
    p += 46 + nlen + elen + clen;
  }
  return {
    names: [...entries.keys()],
    async read(name) {
      const e = entries.get(name);
      if (!e) return null;
      const lh = new DataView(await blob.slice(e.loff, e.loff + 30).arrayBuffer());
      const start = e.loff + 30 + lh.getUint16(26, true) + lh.getUint16(28, true);
      const raw = blob.slice(start, start + e.csize);
      if (e.method === 0) return new Uint8Array(await raw.arrayBuffer());
      if (e.method === 8 && typeof DecompressionStream !== 'undefined') {
        const stream = raw.stream().pipeThrough(new DecompressionStream('deflate-raw'));
        return new Uint8Array(await new Response(stream).arrayBuffer());
      }
      throw new Error('This backup was re-compressed by another app and cannot be read.');
    },
  };
}

return { makeZip, readZip };
})();

// ---- js/actions.js ----
__m['js/actions.js'] = (() => {
// Actions shared by several screens. Each one saves, refreshes the screen, and offers Undo.
const { saveItems, addWear, removeWear, setWash, retire, restore, distinct, todayISO } = __m['js/store.js'];
const { toast, choose, askText, refresh, plural } = __m['js/ui.js'];
const { RETIRE_REASONS, WASH_LABEL } = __m['js/taxonomy.js'];

async function act(items, message, mutate) {
  if (!items.length) return;
  const before = items.map(i => structuredClone(i));
  items.forEach(mutate);
  await saveItems(items);
  refresh();
  toast(message, {
    action: 'Undo',
    onAction: async () => { await saveItems(before); refresh(); toast('Undone'); },
  });
}

const what = items => (items.length === 1 ? '' : plural(items.length, 'item') + ': ');

function wearOn(items, date = todayISO()) {
  const label = date === todayISO() ? 'worn today' : 'worn on ' + date;
  return act(items, `${what(items)}${items.length === 1 ? 'Marked ' : 'marked '}${label}`, i => addWear(i, date));
}

function unwear(items) {
  return act(items, `${what(items)}Removed one wear`, i => removeWear(i));
}

function washTo(items, st) {
  return act(items, `${what(items)}${WASH_LABEL[st]}`, i => setWash(i, st));
}

async function retireFlow(items) {
  const reason = await choose(items.length === 1 ? 'Retire this item?' : `Retire ${items.length} items?`,
    RETIRE_REASONS.map(r => ({ label: r, value: r })),
    { message: 'It leaves your closet but stays in "Retired", so you can restore it any time.' });
  if (!reason) return false;
  await act(items, `${what(items)}Retired (${reason})`, i => retire(i, reason));
  return true;
}

function restoreItems(items) {
  return act(items, `${what(items)}Back in your closet`, i => restore(i));
}

async function moveFlow(items) {
  const current = items.length === 1 ? items[0].location : '';
  const loc = await askText({
    title: items.length === 1 ? 'Where is it kept?' : `Move ${items.length} items`,
    label: 'Location (cupboard, shelf, box, bag…)',
    value: current,
    placeholder: 'e.g. Bedroom cupboard, top shelf left',
    suggestions: distinct(i => i.location),
  });
  if (loc === null) return false;
  await act(items, loc ? `${what(items)}Moved to “${loc}”` : `${what(items)}Location cleared`, i => { i.location = loc; });
  return true;
}

function setFlag(items, patch, message) {
  return act(items, message, i => Object.assign(i.flags, patch));
}

return { act, wearOn, unwear, washTo, retireFlow, restoreItems, moveFlow, setFlag };
})();

// ---- js/backup.js ----
__m['js/backup.js'] = (() => {
// Backup to a single .zip (details + photos) and restore from it.
const db = __m['js/db.js'];
const { state, load, saveSettings, todayISO, resetPhotoCache, normalize } = __m['js/store.js'];
const { makeZip, readZip } = __m['js/zip.js'];

async function exportBackup() {
  const photos = await db.getAll('photos');
  const thumbs = await db.getAll('thumbs');
  const enc = new TextEncoder();
  const manifest = {
    app: 'wardrobe',
    format: 1,
    exportedAt: new Date().toISOString(),
    settings: { ...state.settings, lastBackupAt: 0, changesSinceBackup: 0 },
    items: state.items,
    photos: photos.map(p => ({ id: p.id, itemId: p.itemId, type: p.type })),
  };
  const files = [{ name: 'wardrobe.json', data: enc.encode(JSON.stringify(manifest)) }];
  for (const p of photos) files.push({ name: `photos/${p.id}.jpg`, data: new Uint8Array(p.data) });
  for (const t of thumbs) files.push({ name: `thumbs/${t.id}.jpg`, data: new Uint8Array(t.data) });
  const blob = makeZip(files);
  const name = `wardrobe-backup-${todayISO()}.zip`;
  const file = new File([blob], name, { type: 'application/zip' });

  let saved = false;
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Wardrobe backup' });
      saved = true;
    } catch (e) {
      if (e.name === 'AbortError') return { saved: false, size: blob.size };
    }
  }
  if (!saved) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }
  state.settings.lastBackupAt = Date.now();
  state.settings.changesSinceBackup = 0;
  await saveSettings();
  return { saved: true, size: blob.size, items: state.items.length, photos: photos.length };
}

// mode: 'replace' wipes this phone first; 'merge' adds and overwrites items with the same id.
async function importBackup(file, mode, onProgress = () => {}) {
  const zip = await readZip(file);
  const raw = await zip.read('wardrobe.json');
  if (!raw) throw new Error('This file is not a wardrobe backup.');
  const m = JSON.parse(new TextDecoder().decode(raw));
  if (m.app !== 'wardrobe' || !Array.isArray(m.items)) throw new Error('This file is not a wardrobe backup.');

  if (mode === 'replace') {
    await db.clear('items');
    await db.clear('photos');
    await db.clear('thumbs');
    resetPhotoCache();
  }
  const metas = m.photos || [];
  let done = 0;
  for (const p of metas) {
    const full = await zip.read(`photos/${p.id}.jpg`);
    if (!full) continue;
    let thumb = await zip.read(`thumbs/${p.id}.jpg`);
    if (!thumb) thumb = full;
    await db.put('photos', { id: p.id, itemId: p.itemId, type: p.type || 'image/jpeg', data: full.buffer.slice(full.byteOffset, full.byteOffset + full.byteLength) });
    await db.put('thumbs', { id: p.id, itemId: p.itemId, type: 'image/jpeg', data: thumb.buffer.slice(thumb.byteOffset, thumb.byteOffset + thumb.byteLength) });
    done++;
    if (done % 10 === 0) onProgress(`Restoring photos… ${done}/${metas.length}`);
  }
  await db.putMany('items', m.items.map(i => normalize(i)));

  const s = m.settings || {};
  const merged = { ...state.settings };
  if (mode === 'replace') Object.assign(merged, s, { lastBackupAt: state.settings.lastBackupAt, changesSinceBackup: 0 });
  merged.customTypes = { ...(state.settings.customTypes || {}) };
  for (const [g, list] of Object.entries(s.customTypes || {})) {
    merged.customTypes[g] = [...new Set([...(merged.customTypes[g] || []), ...list])];
  }
  state.settings = merged;
  await saveSettings();
  resetPhotoCache();
  await load();
  return { items: m.items.length, photos: done, exportedAt: m.exportedAt };
}

return { exportBackup, importBackup };
})();

// ---- js/views/closet.js ----
__m['js/views/closet.js'] = (() => {
// Closet: search, quick views, Myntra-style filters, sort, grid, and bulk actions.
const { state, results, VIEWS, viewItems, FACETS, facetCounts, activeFilterCount, SORTS, displayName, byId, saveSettings } = __m['js/store.js'];
const { GROUPS } = __m['js/taxonomy.js'];
const { h, mount, icon, navigate, openSheet, thumbEl, swatch, plural, choose, fmtDate, refresh } = __m['js/ui.js'];
const { wearOn, washTo, retireFlow, moveFlow, restoreItems, act } = __m['js/actions.js'];

const FACET_ORDER = ['group', 'type', 'colors', 'occasions', 'seasons', 'wash', 'flags', 'a:pattern', 'a:fabric', 'a:fit',
  'a:sleeve', 'a:neck', 'a:topLength', 'a:bottomStyle', 'a:rise', 'a:bottomLength', 'a:dressLength', 'a:silhouette',
  'a:ethnicLength', 'a:ethnicStyle', 'a:work', 'a:stitching', 'a:outerClosure', 'a:padding', 'a:wiring', 'a:heelType',
  'a:heelHeight', 'a:material', 'a:care', 'brand', 'size', 'location', 'source', 'sourceMode'];

let bannerSnoozed = false;

function renderCloset(root) {
  const ui = state.ui;
  const total = state.items.filter(i => i.status !== 'retired').length;

  const search = h('input', {
    class: 'search-input', type: 'search', value: ui.q, enterkeyhint: 'search', autocomplete: 'off',
    placeholder: 'Search: blue kurti, office, shelf 2…', 'aria-label': 'Search your wardrobe',
  });
  let timer;
  search.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => { ui.q = search.value.trim(); update(); }, 150);
  });

  const filterBadge = h('span', { class: 'badge-count' });
  const filterBtn = h('button', { class: 'tool-btn', type: 'button', onclick: openFilters }, icon('filter', 18), 'Filters', filterBadge);
  const sortBtn = h('button', { class: 'tool-btn', type: 'button', onclick: pickSort }, icon('sort', 18), h('span', { class: 'sort-label' }));
  const selectBtn = h('button', { class: 'link-btn', type: 'button', onclick: () => setSelecting(!ui.selecting) });

  const viewsRow = h('div', { class: 'chips scroll views-row', role: 'tablist', 'aria-label': 'Quick views' });
  const groupsRow = h('div', { class: 'chips scroll groups-row' });
  const pills = h('div', { class: 'active-filters' });
  const summary = h('div', { class: 'summary' });
  const grid = h('div', { class: 'grid' });
  const selectBar = h('div', { class: 'select-bar' });

  mount(root, 
    h('header', { class: 'page-head' },
      h('div', { class: 'title-row' },
        h('h1', {}, 'My wardrobe'),
        h('span', { class: 'muted' }, total ? plural(total, 'item') : ''),
        h('span', { class: 'spacer' }),
        total ? selectBtn : null),
      total ? h('div', { class: 'search-row' }, h('label', { class: 'search' }, icon('search', 18), search)) : null,
      total ? h('div', { class: 'tools-row' }, filterBtn, sortBtn) : null),
    banners(),
    total ? viewsRow : null,
    total ? groupsRow : null,
    pills,
    total ? summary : null,
    total ? grid : emptyCloset(),
    selectBar,
  );

  update();

  function update() {
    const list = results();
    const n = activeFilterCount();
    filterBadge.textContent = n ? String(n) : '';
    filterBadge.hidden = !n;
    sortBtn.querySelector('.sort-label').textContent = SORTS.find(s => s.key === ui.sort)?.label || 'Sort';
    selectBtn.textContent = ui.selecting ? 'Done' : 'Select';

    // quick views with counts
    viewsRow.replaceChildren(...VIEWS.map(v => {
      const count = viewItems(v.key).length;
      if (!count && v.key !== 'all' && v.key !== ui.view) return null;
      const on = ui.view === v.key;
      return h('button', {
        class: 'chip view-chip' + (on ? ' on' : ''), type: 'button', role: 'tab', 'aria-selected': on ? 'true' : 'false',
        onclick: () => { ui.view = v.key; update(); window.scrollTo({ top: 0 }); },
      }, v.label, h('span', { class: 'chip-count' }, count));
    }).filter(Boolean));

    // category shortcuts
    const gSel = ui.filters.group;
    const gCounts = facetCounts('group');
    groupsRow.replaceChildren(...gCounts.map(([label, count]) => {
      const g = GROUPS.find(x => x.label === label);
      const on = !!gSel?.has(label);
      return h('button', {
        class: 'chip group-chip' + (on ? ' on' : ''), type: 'button',
        onclick: () => {
          if (on) delete ui.filters.group; else ui.filters.group = new Set([label]);
          update();
        },
      }, g ? h('span', { class: 'emoji' }, g.emoji) : null, label, h('span', { class: 'chip-count' }, count));
    }));
    groupsRow.hidden = gCounts.length < 2 && !gSel;

    // active filter pills
    const pillEls = [];
    for (const [key, set] of Object.entries(ui.filters)) {
      if (!set?.size) continue;
      const f = FACETS.find(x => x.key === key);
      for (const v of set) {
        pillEls.push(h('button', {
          class: 'pill', type: 'button', 'aria-label': `Remove filter ${v}`,
          onclick: () => { set.delete(v); if (!set.size) delete ui.filters[key]; update(); },
        }, key === 'colors' ? swatch(v) : null, h('span', { class: 'pill-k' }, f?.label + ': '), v, icon('x', 14)));
      }
    }
    if (ui.q) pillEls.unshift(h('button', { class: 'pill', type: 'button', onclick: () => { ui.q = ''; search.value = ''; update(); } }, h('span', { class: 'pill-k' }, 'Search: '), ui.q, icon('x', 14)));
    if (pillEls.length > 1) pillEls.push(h('button', { class: 'link-btn small', type: 'button', onclick: clearAll }, 'Clear all'));
    pills.replaceChildren(...pillEls);

    const viewLabel = VIEWS.find(v => v.key === ui.view)?.label;
    summary.textContent = `${plural(list.length, 'item')}${ui.view !== 'all' ? ' · ' + viewLabel : ''}`;

    grid.replaceChildren(...(list.length ? list.map(card) : [noResults()]));
    paintSelectBar();
  }

  function clearAll() {
    ui.filters = {}; ui.q = ''; search.value = ''; update();
  }

  function noResults() {
    return h('div', { class: 'empty small' },
      h('p', {}, 'Nothing matches.'),
      (activeFilterCount() || ui.q) ? h('button', { class: 'btn', type: 'button', onclick: clearAll }, 'Clear search & filters') : null,
      ui.view !== 'all' ? h('button', { class: 'btn', type: 'button', onclick: () => { ui.view = 'all'; update(); } }, 'Show all items') : null);
  }

  function card(i) {
    const sel = ui.selected.has(i.id);
    const badges = [];
    if (i.status === 'retired') badges.push(['retired', i.retired?.reason || 'Retired']);
    else {
      if (i.wash.state === 'needs_wash') badges.push(['wash', 'Needs wash']);
      if (i.wash.state === 'laundry') badges.push(['laundry', 'In wash']);
      if (i.flags.newTags) badges.push(['new', 'New']);
      if (i.flags.tailor) badges.push(['alter', 'At tailor']);
      else if (i.flags.alter) badges.push(['alter', 'Alteration']);
      if (i.flags.repair) badges.push(['danger', 'Repair']);
      if (i.flags.lent) badges.push(['lent', 'Lent']);
    }
    const meta = [i.wears ? `Worn ${i.wears}×` : 'Not worn yet'];
    if (i.location) meta.push(i.location);
    const el = h('button', { class: 'card' + (sel ? ' selected' : ''), type: 'button', 'aria-label': displayName(i) },
      h('div', { class: 'card-media' },
        thumbEl(i, 'card-img'),
        badges.length ? h('div', { class: 'badges' }, badges.map(([k, t]) => h('span', { class: 'badge b-' + k }, t))) : null,
        i.favorite ? h('span', { class: 'fav' }, icon('heart', 14)) : null,
        ui.selecting ? h('span', { class: 'check' + (sel ? ' on' : '') }, icon('check', 14)) : null),
      h('div', { class: 'card-body' },
        h('div', { class: 'card-name' }, displayName(i)),
        h('div', { class: 'card-meta' }, meta.join(' · '))));
    attachPress(el, i);
    return el;
  }

  // tap = open (or toggle while selecting); long-press = start selecting
  function attachPress(el, i) {
    let timer = null, long = false;
    el.addEventListener('pointerdown', () => {
      long = false;
      timer = setTimeout(() => {
        long = true;
        if (!ui.selecting) setSelecting(true, false);
        toggle(i.id);
        navigator.vibrate?.(15);
      }, 480);
    });
    const cancel = () => clearTimeout(timer);
    el.addEventListener('pointerup', cancel);
    el.addEventListener('pointerleave', cancel);
    el.addEventListener('pointercancel', cancel);
    el.addEventListener('contextmenu', e => e.preventDefault());
    el.addEventListener('click', () => {
      if (long) return;
      if (ui.selecting) toggle(i.id);
      else navigate('#/item/' + i.id);
    });
  }

  function toggle(id) {
    ui.selected.has(id) ? ui.selected.delete(id) : ui.selected.add(id);
    update();
  }

  function setSelecting(on, redraw = true) {
    ui.selecting = on;
    if (!on) ui.selected.clear();
    document.body.classList.toggle('selecting', on);
    if (redraw) update();
  }

  function paintSelectBar() {
    document.body.classList.toggle('selecting', ui.selecting);
    if (!ui.selecting) { selectBar.replaceChildren(); selectBar.hidden = true; return; }
    selectBar.hidden = false;
    const items = [...ui.selected].map(byId).filter(Boolean);
    const n = items.length;
    const done = () => { ui.selecting = false; ui.selected.clear(); };
    const run = fn => async () => { if (!n) return; done(); await fn(items); };
    const retiredView = ui.view === 'retired';
    selectBar.replaceChildren(
      h('div', { class: 'select-count' }, n ? `${n} selected` : 'Tap items to select'),
      h('div', { class: 'select-actions' },
        retiredView
          ? h('button', { class: 'sb-btn', type: 'button', disabled: !n, onclick: run(restoreItems) }, icon('restore'), 'Restore')
          : [
            h('button', { class: 'sb-btn', type: 'button', disabled: !n, onclick: run(x => wearOn(x)) }, icon('hanger'), 'Wore today'),
            h('button', { class: 'sb-btn', type: 'button', disabled: !n, onclick: run(x => washTo(x, 'needs_wash')) }, icon('washer'), 'Needs wash'),
            h('button', { class: 'sb-btn', type: 'button', disabled: !n, onclick: run(x => washTo(x, 'clean')) }, icon('check'), 'Clean'),
          ],
        h('button', { class: 'sb-btn', type: 'button', onclick: () => moreBulk(items) }, icon('more'), 'More')));
  }

  async function moreBulk(items) {
    const list = results();
    const opts = [
      { label: 'Select all shown', value: 'all', icon: 'check', hint: plural(list.length, 'item') },
      ...(items.length ? [
        { label: 'Put in wash / laundry', value: 'laundry', icon: 'washer' },
        { label: 'Mark worn, can re-wear', value: 'worn', icon: 'hanger' },
        { label: 'Move to location…', value: 'move', icon: 'pin' },
        { label: 'Add to favourites', value: 'fav', icon: 'heart' },
        { label: 'Retire…', value: 'retire', icon: 'archive', hint: 'Torn, donated, not wearing again…' },
      ] : []),
      { label: 'Clear selection', value: 'none', icon: 'x' },
    ];
    const v = await choose(items.length ? `${items.length} selected` : 'Selection', opts);
    if (v === 'all') { list.forEach(i => ui.selected.add(i.id)); update(); }
    if (v === 'none') { ui.selected.clear(); update(); }
    const finish = () => { ui.selecting = false; ui.selected.clear(); };
    if (v === 'laundry') { finish(); washTo(items, 'laundry'); }
    if (v === 'worn') { finish(); washTo(items, 'worn'); }
    if (v === 'move' && await moveFlow(items)) { finish(); refresh(); }
    if (v === 'fav') { finish(); act(items, 'Added to favourites', i => { i.favorite = true; }); }
    if (v === 'retire' && await retireFlow(items)) { finish(); refresh(); }
  }

  async function pickSort() {
    const v = await choose('Sort by', SORTS.map(s => ({ label: s.label, value: s.key, icon: s.key === ui.sort ? 'check' : null })));
    if (v) { ui.sort = v; update(); }
  }

  function openFilters() {
    const body = h('div', { class: 'filters' });
    const showBtn = h('button', { class: 'btn primary grow', type: 'button' });
    const expanded = new Set();
    const s = openSheet({
      title: 'Filters', tall: true, body,
      footer: [
        h('button', { class: 'btn', type: 'button', onclick: () => { ui.filters = {}; paint(); update(); } }, 'Clear all'),
        showBtn,
      ],
    });
    showBtn.addEventListener('click', () => s.close());
    paint();

    function paint() {
      const scroller = body.closest('.sheet-body');
      const keep = scroller ? scroller.scrollTop : 0;
      const sections = [];
      for (const key of FACET_ORDER) {
        const f = FACETS.find(x => x.key === key);
        const entries = facetCounts(key);
        if (!entries.length) continue;
        const sel = ui.filters[key] || new Set();
        const limit = expanded.has(key) ? Infinity : 12;
        sections.push(h('section', { class: 'facet' },
          h('h3', {}, f.label, sel.size ? h('span', { class: 'facet-sel' }, ` · ${sel.size} selected`) : null),
          h('div', { class: 'chips wrap' }, entries.slice(0, limit).map(([v, c]) => h('button', {
            class: 'chip' + (sel.has(v) ? ' on' : ''), type: 'button', 'aria-pressed': sel.has(v) ? 'true' : 'false',
            disabled: !c && !sel.has(v),
            onclick: () => {
              const set = ui.filters[key] || (ui.filters[key] = new Set());
              set.has(v) ? set.delete(v) : set.add(v);
              if (!set.size) delete ui.filters[key];
              paint(); update();
            },
          }, key === 'colors' ? swatch(v) : null, v, h('span', { class: 'chip-count' }, c)))),
          entries.length > 12 && !expanded.has(key)
            ? h('button', { class: 'link-btn small', type: 'button', onclick: () => { expanded.add(key); paint(); } }, `Show all ${entries.length}`)
            : null));
      }
      body.replaceChildren(...(sections.length ? sections : [h('p', { class: 'muted' }, 'Add a few items with details to filter them here.')]));
      showBtn.textContent = `Show ${plural(results().length, 'item')}`;
      if (scroller) scroller.scrollTop = keep;
    }
  }

  function banners() {
    const s = state.settings;
    const total = state.items.length;
    if (!total || bannerSnoozed) return null;
    const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    if (!standalone && !s.installHintDismissed) {
      return h('div', { class: 'banner' },
        icon('info', 18),
        h('div', { class: 'banner-text' }, h('strong', {}, 'Add this app to your home screen'), h('span', {}, 'Your wardrobe lives only on this phone. Installing it keeps the browser from clearing it.')),
        h('div', { class: 'banner-actions' },
          h('button', { class: 'btn small primary', type: 'button', onclick: () => navigate('#/more') }, 'How'),
          h('button', { class: 'btn small', type: 'button', onclick: async () => { s.installHintDismissed = true; await saveSettings(); bannerSnoozed = true; navigate('#/', { replace: true }); } }, 'Done')));
    }
    const stale = Date.now() - (s.lastBackupAt || 0) > 14 * 86400000;
    if (stale && (s.changesSinceBackup || 0) >= 15) {
      return h('div', { class: 'banner' },
        icon('download', 18),
        h('div', { class: 'banner-text' }, h('strong', {}, 'Time for a backup'),
          h('span', {}, s.lastBackupAt ? `Last backup ${fmtDate(new Date(s.lastBackupAt).toISOString().slice(0, 10))}. ` : 'You have never backed up. ', 'Photos and details exist only on this phone.')),
        h('div', { class: 'banner-actions' },
          h('button', { class: 'btn small primary', type: 'button', onclick: () => navigate('#/more') }, 'Back up'),
          h('button', { class: 'btn small', type: 'button', onclick: () => { bannerSnoozed = true; navigate('#/', { replace: true }); } }, 'Later')));
    }
    return null;
  }
}

function emptyCloset() {
  return h('div', { class: 'empty' },
    h('div', { class: 'empty-art' }, '👗👕👖'),
    h('h2', {}, 'Let’s fill your wardrobe'),
    h('p', {}, 'Add clothes one by one: a photo, a category and a few taps. Everything stays on this phone.'),
    h('button', { class: 'btn primary big', type: 'button', onclick: () => navigate('#/add') }, icon('plus'), 'Add your first item'),
    h('div', { class: 'tips' },
      h('p', {}, h('strong', {}, 'Tip: '), 'Do it one cupboard shelf at a time. Type the shelf’s location once, then use “Save & add next”. Category, location and shop carry over, so each next item takes a few seconds.'),
      h('p', {}, h('strong', {}, 'Photos: '), 'Lay the item flat on a plain bedsheet in good light. Product photos saved from Myntra or AJIO work too.')));
}

return { renderCloset };
})();

// ---- js/views/item.js ----
__m['js/views/item.js'] = (() => {
// Item detail: photos, wear & wash, flags, location, details, purchase, find-online, history.
const { state, byId, displayName, sourceLabel, washEveryOf, costPerWear, saveItem, deleteItem, newItem, fullUrl, photoBlob, todayISO, savePhoto, uid, distinct } = __m['js/store.js'];
const { GROUP, ATTRS, MEASURES, WASH_STATES, siteFromUrl } = __m['js/taxonomy.js'];
const { h, mount, icon, navigate, goBack, openSheet, confirmDialog, choose, askText, toast, swatch, fmtDate, relDays, money, fromCm, plural, refresh } = __m['js/ui.js'];
const { wearOn, unwear, washTo, retireFlow, restoreItems, moveFlow, act } = __m['js/actions.js'];

function renderItem(root, id) {
  const i = byId(id);
  if (!i) {
    mount(root, h('div', { class: 'empty' }, h('h2', {}, 'Item not found'), h('button', { class: 'btn', type: 'button', onclick: () => navigate('#/', { replace: true }) }, 'Back to wardrobe')));
    return;
  }
  const g = GROUP[i.group];
  const retired = i.status === 'retired';

  mount(root, 
    h('header', { class: 'bar' },
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Back', onclick: () => goBack('#/') }, icon('back', 22)),
      h('div', { class: 'bar-title' }, g ? `${g.emoji} ${i.type || g.label}` : 'Item'),
      h('button', { class: 'icon-btn' + (i.favorite ? ' fav-on' : ''), type: 'button', 'aria-label': i.favorite ? 'Remove from favourites' : 'Add to favourites', onclick: () => act([i], i.favorite ? 'Removed from favourites' : 'Added to favourites', x => { x.favorite = !x.favorite; }) }, icon('heart', 22)),
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Edit', onclick: () => navigate('#/edit/' + i.id) }, icon('edit', 22)),
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'More actions', onclick: () => moreMenu(i) }, icon('more', 22))),
    gallery(i),
    h('div', { class: 'item-head' },
      h('h1', {}, displayName(i)),
      h('p', { class: 'muted' }, [g?.label, i.type, i.brand, i.size && `Size ${i.size}`].filter(Boolean).join(' · '))),
    retired ? h('div', { class: 'banner warn' }, icon('archive', 18),
      h('div', { class: 'banner-text' }, h('strong', {}, `Retired: ${i.retired?.reason || ''}`), h('span', {}, [i.retired?.date && fmtDate(i.retired.date), i.retired?.note].filter(Boolean).join(' · '))),
      h('div', { class: 'banner-actions' }, h('button', { class: 'btn small primary', type: 'button', onclick: () => restoreItems([i]) }, 'Restore'))) : null,
    retired ? null : wearCard(i),
    retired ? null : flagsCard(i),
    locationCard(i),
    detailsCard(i),
    purchaseCard(i),
    measurementsCard(i),
    historyCard(i),
    i.notes ? h('section', { class: 'card-box' }, h('h3', {}, 'Notes'), h('p', { class: 'pre' }, i.notes)) : null,
    h('div', { class: 'item-foot' },
      retired
        ? h('button', { class: 'btn', type: 'button', onclick: () => restoreItems([i]) }, icon('restore'), 'Restore to closet')
        : h('button', { class: 'btn', type: 'button', onclick: () => retireFlow([i]) }, icon('archive'), 'Retire (torn, not wearing…)'),
      h('p', { class: 'muted small' }, `Added ${fmtDate(new Date(i.createdAt).toISOString().slice(0, 10))}`)),
  );
}

function gallery(i) {
  if (!i.photoIds.length) {
    return h('button', { class: 'gallery empty-gallery', type: 'button', onclick: () => navigate('#/edit/' + i.id) },
      h('span', { class: 'big-emoji' }, GROUP[i.group]?.emoji || '👕'), h('span', {}, 'Add a photo'));
  }
  const track = h('div', { class: 'gallery-track' });
  i.photoIds.forEach((pid, n) => {
    const img = h('img', { alt: `${displayName(i)} photo ${n + 1}`, decoding: 'async' });
    fullUrl(pid).then(u => { if (u) img.src = u; });
    track.append(h('button', { class: 'gallery-slide', type: 'button', onclick: () => viewer(i, n) }, img));
  });
  const dots = i.photoIds.length > 1 ? h('div', { class: 'dots' }, i.photoIds.map((_, n) => h('span', { class: 'dot' + (n === 0 ? ' on' : '') }))) : null;
  if (dots) track.addEventListener('scroll', () => {
    const n = Math.round(track.scrollLeft / track.clientWidth);
    [...dots.children].forEach((d, k) => d.classList.toggle('on', k === n));
  }, { passive: true });
  return h('div', { class: 'gallery' }, track, dots);
}

function viewer(i, start) {
  const imgs = i.photoIds.map(pid => {
    const img = h('img', { alt: '' });
    fullUrl(pid).then(u => { if (u) img.src = u; });
    return h('div', { class: 'viewer-slide' }, img);
  });
  const track = h('div', { class: 'viewer-track' }, imgs);
  const close = () => { el.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  const el = h('div', { class: 'viewer', role: 'dialog', 'aria-label': 'Photo viewer' },
    track, h('button', { class: 'icon-btn viewer-x', type: 'button', 'aria-label': 'Close', onclick: close }, icon('x', 24)));
  document.body.append(el);
  document.addEventListener('keydown', onKey);
  requestAnimationFrame(() => { track.scrollLeft = start * track.clientWidth; });
}

function wearCard(i) {
  const every = washEveryOf(i);
  const ws = i.wash.state;
  const stateLine = {
    clean: 'Clean and ready',
    worn: `Worn ${plural(i.wash.since || 0, 'time')} since last wash`,
    needs_wash: 'Needs a wash',
    laundry: `In wash${i.wash.sentAt ? ' since ' + relDays(i.wash.sentAt) : ''}`,
  }[ws];
  const washHint = every > 0
    ? `Reminds you to wash after every ${plural(every, 'wear')}${ws === 'worn' ? ` (${i.wash.since}/${every})` : ''}`
    : 'No automatic wash reminder';
  return h('section', { class: 'card-box wear-box' },
    h('div', { class: 'wear-top' },
      h('div', {},
        h('div', { class: 'big-number' }, String(i.wears || 0), h('small', {}, (i.wears === 1 ? ' wear' : ' wears'))),
        h('div', { class: 'muted small' }, i.lastWorn ? `Last worn ${relDays(i.lastWorn)}` : (i.wears ? 'No dates recorded yet' : 'Not worn yet'))),
      h('div', { class: 'wear-btns' },
        h('button', { class: 'btn primary', type: 'button', onclick: () => wearOn([i]) }, icon('hanger'), 'Wore it today'),
        h('div', { class: 'row gap6' },
          h('button', { class: 'btn small', type: 'button', onclick: () => pickDate(i) }, icon('calendar', 16), 'Other day'),
          h('button', { class: 'btn small', type: 'button', 'aria-label': 'Remove one wear', disabled: !(i.wears > 0), onclick: () => unwear([i]) }, icon('minus', 16), '1')))),
    h('div', { class: 'wash-line' }, h('span', { class: 'status-dot s-' + ws }), h('strong', {}, stateLine)),
    h('div', { class: 'seg', role: 'group', 'aria-label': 'Wash status' },
      WASH_STATES.map(s => h('button', {
        class: 'seg-btn' + (s.key === ws ? ' on' : ''), type: 'button', 'aria-pressed': s.key === ws ? 'true' : 'false',
        onclick: () => { if (s.key !== ws) washTo([i], s.key); },
      }, s.short))),
    h('p', { class: 'muted small' }, washHint, '. You can set any status yourself at any time.'));
}

async function pickDate(i) {
  const input = h('input', { class: 'input', type: 'date', value: todayISO(), max: todayISO() });
  let picked = null;
  const s = openSheet({
    title: 'When did you wear it?',
    body: h('label', { class: 'field' }, h('span', { class: 'field-label' }, 'Date'), input),
    footer: [
      h('button', { class: 'btn', type: 'button', onclick: () => s.close() }, 'Cancel'),
      h('button', { class: 'btn primary', type: 'button', onclick: () => { picked = input.value; s.close(); } }, 'Add wear'),
    ],
    onClose: () => { if (picked) wearOn([i], picked); },
  });
}

function flagsCard(i) {
  const f = i.flags;
  const row = (on, ico, title, sub, onToggle, extra) => h('div', { class: 'flag-row' + (on ? ' on' : '') },
    h('span', { class: 'flag-ic' }, icon(ico, 18)),
    h('div', { class: 'flag-text' }, h('strong', {}, title), sub ? h('small', {}, sub) : null, extra),
    h('button', { class: 'switch' + (on ? ' on' : ''), type: 'button', role: 'switch', 'aria-checked': on ? 'true' : 'false', 'aria-label': title, onclick: onToggle }, h('span', {})));

  const editNote = (field, title) => h('button', { class: 'link-btn small', type: 'button', onclick: async () => {
    const v = await askText({ title, label: 'Note', value: f[field] || '', placeholder: field === 'alterNote' ? 'e.g. shorten sleeves 2 inch, take in waist' : 'e.g. button missing, seam open' });
    if (v !== null) act([i], 'Note saved', x => { x.flags[field] = v; });
  } }, f[field] ? 'Edit note' : 'Add note');

  return h('section', { class: 'card-box' },
    h('h3', {}, 'Condition & where it is'),
    row(f.newTags, 'tag', 'New, tags still on', f.newTags ? 'Clears itself the first time you wear it' : null,
      () => act([i], f.newTags ? 'No longer marked new' : 'Marked new', x => { x.flags.newTags = !f.newTags; })),
    row(f.alter, 'scissors', 'Needs alteration', f.alterNote || null,
      () => act([i], f.alter ? 'Alteration done' : 'Marked for alteration', x => { const was = x.flags.alter; x.flags.alter = !was; if (was) x.flags.tailor = false; }),
      f.alter ? editNote('alterNote', 'What needs altering?') : null),
    row(f.tailor, 'scissors', 'At the tailor', f.tailor ? [f.tailorName, f.tailorSince && `since ${fmtDate(f.tailorSince)} (${relDays(f.tailorSince)})`].filter(Boolean).join(' · ') : null,
      async () => {
        if (f.tailor) {
          const done = await choose('Back from the tailor?', [
            { label: 'Yes, alteration is done', value: 'done', icon: 'check' },
            { label: 'Back, but still needs work', value: 'back', icon: 'scissors' },
          ]);
          if (done === 'done') act([i], 'Back from tailor, alteration done', x => { x.flags.tailor = false; x.flags.alter = false; });
          if (done === 'back') act([i], 'Back from tailor', x => { x.flags.tailor = false; });
        } else {
          const name = await askText({ title: 'Given to which tailor?', label: 'Tailor (optional)', value: f.tailorName, suggestions: distinct(x => x.flags.tailorName), ok: 'Mark at tailor' });
          if (name !== null) act([i], 'Marked at tailor', x => { x.flags.tailor = true; x.flags.tailorName = name; x.flags.tailorSince = todayISO(); });
        }
      }),
    row(f.repair, 'info', 'Needs repair', f.repairNote || null,
      () => act([i], f.repair ? 'Repair done' : 'Marked for repair', x => { x.flags.repair = !f.repair; }),
      f.repair ? editNote('repairNote', 'What needs repair?') : null),
    row(f.lent, 'share', 'Lent to someone', f.lent ? [f.lentTo && `To ${f.lentTo}`, f.lentSince && `since ${fmtDate(f.lentSince)}`].filter(Boolean).join(' · ') : null,
      async () => {
        if (f.lent) act([i], 'Marked returned', x => { x.flags.lent = false; });
        else {
          const who = await askText({ title: 'Lent to whom?', label: 'Name (optional)', suggestions: distinct(x => x.flags.lentTo), ok: 'Mark lent' });
          if (who !== null) act([i], 'Marked lent', x => { x.flags.lent = true; x.flags.lentTo = who; x.flags.lentSince = todayISO(); });
        }
      }));
}

function locationCard(i) {
  return h('button', { class: 'card-box loc-box', type: 'button', onclick: () => moveFlow([i]) },
    icon('pin', 20),
    h('div', { class: 'grow' }, h('small', { class: 'muted' }, 'Kept at'), h('div', {}, i.location || 'Add where it’s kept')),
    icon('edit', 18, 'muted'));
}

function detailsCard(i) {
  const g = GROUP[i.group];
  const rows = [];
  if (i.colors?.length) rows.push(['Colour', h('span', { class: 'colors-inline' }, i.colors.map(c => h('span', { class: 'color-tag' }, swatch(c), c)))]);
  for (const key of g?.attrs || Object.keys(i.attrs || {})) {
    const v = i.attrs?.[key];
    if (v) rows.push([ATTRS[key]?.label || key, v]);
  }
  if (i.occasions?.length) rows.push(['Occasion', i.occasions.join(', ')]);
  if (i.seasons?.length) rows.push(['Season', i.seasons.join(', ')]);
  if (i.brand) rows.push(['Brand', i.brand]);
  if (i.size) rows.push(['Size', i.size]);
  if (!rows.length) {
    return h('section', { class: 'card-box' }, h('h3', {}, 'Details'),
      h('p', { class: 'muted' }, 'No details yet. Add colour, fit, occasion… so filters can find it.'),
      h('button', { class: 'btn small', type: 'button', onclick: () => navigate('#/edit/' + i.id) }, icon('edit', 16), 'Add details'));
  }
  return h('section', { class: 'card-box' }, h('h3', {}, 'Details'),
    h('dl', { class: 'kv' }, rows.map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])));
}

function purchaseCard(i) {
  const s = i.source || {};
  const label = sourceLabel(i);
  const rows = [];
  if (label) rows.push(['From', label + (s.mode === 'shop' && s.place ? `, ${s.place}` : '')]);
  if (s.mode === 'gift' && s.from) rows.push(['Gift from', s.from]);
  if (s.date) rows.push(['Bought', fmtDate(s.date)]);
  if (i.price > 0) rows.push(['Price', money(i.price)]);
  const cpw = costPerWear(i);
  if (cpw !== null) rows.push(['Cost per wear', money(Math.round(cpw)) + (i.wears ? '' : ' (not worn yet)')]);

  const link = s.url
    ? h('a', { class: 'btn', href: s.url, target: '_blank', rel: 'noopener noreferrer' }, icon('external', 16),
      `Open on ${siteFromUrl(s.url) || 'website'}`)
    : null;

  return h('section', { class: 'card-box' },
    h('h3', {}, 'Where it’s from'),
    rows.length ? h('dl', { class: 'kv' }, rows.map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])) : h('p', { class: 'muted' }, 'Not filled in.'),
    link ? h('div', { class: 'row wrap gap8 mt8' }, link,
      s.mode !== 'online' ? h('small', { class: 'muted' }, 'Same or similar product online') : null) : findOnline(i));
}

// For things bought offline (or links not saved yet): help find the product page online.
function findOnline(i) {
  const q = [i.brand, i.colors?.[0], i.attrs?.pattern && i.attrs.pattern !== 'Solid' ? i.attrs.pattern : '', i.type || GROUP[i.group]?.label]
    .filter(Boolean).join(' ').toLowerCase();
  const enc = encodeURIComponent(q);
  const slug = q.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const links = [
    ['Myntra', `https://www.myntra.com/${slug}?rawQuery=${enc}`],
    ['AJIO', `https://www.ajio.com/search/?text=${enc}`],
    ['Google', `https://www.google.com/search?q=${enc}`],
  ];
  return h('div', { class: 'find-online' },
    h('p', { class: 'small' }, h('strong', {}, 'Find it online. '), 'Search for this item. When you find its page, copy the link and save it here.'),
    h('div', { class: 'row wrap gap6' },
      links.map(([name, url]) => h('a', { class: 'btn small', href: url, target: '_blank', rel: 'noopener noreferrer' }, icon('search', 15), name)),
      i.photoIds.length ? h('button', { class: 'btn small', type: 'button', onclick: () => shareToLens(i) }, icon('image', 15), 'Search by photo') : null,
      h('button', { class: 'btn small primary', type: 'button', onclick: () => pasteLink(i) }, icon('link', 15), 'Save link')),
    h('p', { class: 'muted small' }, `Searching for “${q || 'item'}”. Add brand and colour for better results.`));
}

async function shareToLens(i) {
  const blob = await photoBlob(i.photoIds[0]);
  const file = blob && new File([blob], 'item.jpg', { type: 'image/jpeg' });
  if (file && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); } catch { /* cancelled */ }
    toast('Pick Google or Google Lens in the share menu');
  } else {
    toast('Open Google Lens and choose this photo from your gallery', { duration: 6000 });
  }
}

async function pasteLink(i) {
  const v = await askText({ title: 'Product link', label: 'Paste the link from Myntra, AJIO or any website', placeholder: 'https://…', type: 'url', value: i.source?.url || '' });
  if (v === null) return;
  if (v && !/^https?:\/\//i.test(v)) { toast('That does not look like a link. It should start with https://'); return; }
  act([i], v ? 'Link saved' : 'Link removed', x => {
    x.source.url = v;
    x.source.site = v ? siteFromUrl(v) : '';
    if (!x.source.mode && v) x.source.mode = 'online';
  });
}

function measurementsCard(i) {
  const unit = state.settings.unit;
  const keys = Object.keys(i.measurements || {}).filter(k => i.measurements[k] > 0);
  if (!keys.length) return null;
  return h('section', { class: 'card-box' }, h('h3', {}, 'Measurements'),
    h('dl', { class: 'kv' }, keys.map(k => [h('dt', {}, MEASURES[k]?.label || k), h('dd', {}, `${fromCm(i.measurements[k], unit)} ${unit}`)])));
}

function historyCard(i) {
  const log = [...(i.wearLog || [])].reverse();
  const extra = (i.wears || 0) - log.length;
  if (!log.length && extra <= 0) return null;
  let showAll = false;
  const list = h('ul', { class: 'history' });
  const paint = () => {
    const shown = showAll ? log : log.slice(0, 8);
    list.replaceChildren(); mount(list, 
      ...shown.map(d => h('li', {}, icon('calendar', 15), fmtDate(d), h('span', { class: 'muted small' }, relDays(d)))),
      extra > 0 ? h('li', { class: 'muted' }, `+ ${plural(extra, 'wear')} from before you added it`) : null,
      !showAll && log.length > 8 ? h('li', {}, h('button', { class: 'link-btn small', type: 'button', onclick: () => { showAll = true; paint(); } }, `Show all ${log.length}`)) : null);
  };
  paint();
  return h('section', { class: 'card-box' }, h('h3', {}, 'Wear history'), list);
}

async function moreMenu(i) {
  const v = await choose(displayName(i), [
    { label: 'Edit details & photos', value: 'edit', icon: 'edit' },
    { label: 'Duplicate', value: 'dup', icon: 'plus', hint: 'For a similar item, e.g. the same kurti in another colour' },
    i.status === 'retired'
      ? { label: 'Restore to closet', value: 'restore', icon: 'restore' }
      : { label: 'Retire…', value: 'retire', icon: 'archive', hint: 'Torn, donated, not wearing again…' },
    { label: 'Delete permanently', value: 'delete', icon: 'trash', danger: true },
  ]);
  if (v === 'edit') navigate('#/edit/' + i.id);
  if (v === 'retire') retireFlow([i]);
  if (v === 'restore') restoreItems([i]);
  if (v === 'dup') {
    const copy = newItem({
      ...structuredClone(i), id: uid(), createdAt: Date.now(), name: i.name ? i.name + ' (copy)' : '',
      photoIds: [], wears: 0, wearLog: [], lastWorn: '', favorite: false, status: 'active', retired: null,
      wash: { state: 'clean', since: 0, auto: false, sentAt: '', washedAt: '' },
    });
    // copy photos so the two items do not share files
    for (const pid of i.photoIds) {
      const full = await photoBlob(pid);
      if (!full) continue;
      const npid = uid();
      const { processPhoto } = __m['js/images.js'];
      const p = await processPhoto(full);
      await savePhoto(npid, copy.id, p.full, p.thumb);
      copy.photoIds.push(npid);
    }
    await saveItem(copy);
    toast('Duplicated. Change what differs.');
    navigate('#/edit/' + copy.id);
  }
  if (v === 'delete') {
    const ok = await confirmDialog(
      `“${displayName(i)}” and its photos will be removed from this phone. This cannot be undone. To keep a record instead, use Retire.`,
      { title: 'Delete permanently?', ok: 'Delete', danger: true });
    if (!ok) return;
    await deleteItem(i.id);
    toast('Deleted');
    navigate('#/', { replace: true });
    refresh();
  }
}

return { renderItem };
})();

// ---- js/views/edit.js ----
__m['js/views/edit.js'] = (() => {
// Add / edit an item. "Save & add next" carries category, location and shop over to the next item.
const { state, byId, newItem, saveItem, savePhoto, deletePhotos, thumbUrl, displayName, typesFor, distinct, uid, saveSettings, washEveryOf } = __m['js/store.js'];
const { GROUPS, GROUP, ATTRS, COLORS, OCCASIONS, SEASONS, MEASURES, WASH_STATES, SOURCES, defaultWashEvery, siteFromUrl } = __m['js/taxonomy.js'];
const { h, mount, icon, navigate, goBack, setLeaveGuard, chipGroup, askText, toast, fromCm, toCm } = __m['js/ui.js'];
const { processPhoto } = __m['js/images.js'];

let nextPreset = null;

function renderEdit(root, id) {
  const existing = id ? byId(id) : null;
  if (id && !existing) {
    mount(root, h('div', { class: 'empty' }, h('h2', {}, 'Item not found'), h('button', { class: 'btn', type: 'button', onclick: () => navigate('#/', { replace: true }) }, 'Back')));
    return;
  }
  const isNew = !existing;
  const preset = isNew ? nextPreset : null;
  const draft = existing ? structuredClone(existing) : newItem(preset ? structuredClone(preset) : {});
  let dirty = false;
  let processing = 0;
  const pending = new Map();   // new photos: id -> { full, thumb, url }
  const removed = new Set();   // saved photos the user removed

  setLeaveGuard(() => !dirty || confirm('Discard your changes?'));

  const nameInput = h('input', { class: 'input', type: 'text', value: draft.name, autocomplete: 'off', maxlength: 80 });
  const touch = () => { dirty = true; nameInput.placeholder = displayName({ ...draft, name: '' }); };
  nameInput.addEventListener('input', () => { draft.name = nameInput.value; touch(); });
  nameInput.placeholder = displayName({ ...draft, name: '' });

  // ---------- photos ----------
  const camInput = h('input', { type: 'file', accept: 'image/*', capture: 'environment', hidden: true });
  const galInput = h('input', { type: 'file', accept: 'image/*', multiple: true, hidden: true });
  for (const inp of [camInput, galInput]) inp.addEventListener('change', () => { addFiles([...inp.files]); inp.value = ''; });
  const photoGrid = h('div', { class: 'photo-grid' });
  const colorNote = h('small', { class: 'hint' });

  async function addFiles(files) {
    for (const file of files) {
      processing++;
      paintPhotos();
      try {
        const p = await processPhoto(file);
        const pid = uid();
        pending.set(pid, { ...p, url: URL.createObjectURL(p.thumb) });
        draft.photoIds.push(pid);
        if (!draft.colors.length && p.colors.length) {
          draft.colors = [...p.colors];
          colorChips.setValue(draft.colors);
          colorNote.textContent = 'Guessed from your photo. Tap to correct.';
        }
        touch();
      } catch {
        toast('Could not read that photo. Try another one.');
      } finally {
        processing--;
        paintPhotos();
      }
    }
  }

  function paintPhotos() {
    const tiles = draft.photoIds.map((pid, n) => {
      const img = h('img', { alt: `Photo ${n + 1}` });
      const p = pending.get(pid);
      if (p) img.src = p.url; else thumbUrl(pid).then(u => { if (u) img.src = u; });
      return h('div', { class: 'photo-tile' }, img,
        n === 0 ? h('span', { class: 'cover-tag' }, 'Cover')
          : h('button', { class: 'tile-btn left', type: 'button', 'aria-label': 'Make cover photo', onclick: () => { draft.photoIds.splice(n, 1); draft.photoIds.unshift(pid); touch(); paintPhotos(); } }, 'Cover'),
        h('button', { class: 'tile-btn', type: 'button', 'aria-label': 'Remove photo', onclick: () => removePhoto(pid) }, icon('x', 14)));
    });
    for (let k = 0; k < processing; k++) tiles.push(h('div', { class: 'photo-tile loading' }, h('span', { class: 'spinner' })));
    photoGrid.replaceChildren(...tiles,
      h('button', { class: 'photo-add', type: 'button', onclick: () => camInput.click() }, icon('camera', 24), 'Camera'),
      h('button', { class: 'photo-add', type: 'button', onclick: () => galInput.click() }, icon('image', 24), 'Gallery'));
  }
  function removePhoto(pid) {
    draft.photoIds = draft.photoIds.filter(x => x !== pid);
    if (pending.has(pid)) { URL.revokeObjectURL(pending.get(pid).url); pending.delete(pid); }
    else removed.add(pid);
    touch();
    paintPhotos();
  }
  paintPhotos();

  // ---------- category & type ----------
  const typeBox = h('div');
  const attrsBox = h('div');
  const measuresBox = h('div');
  const sizeChipsBox = h('div');
  const washInput = h('input', { class: 'input narrow', type: 'number', min: 0, max: 50, inputmode: 'numeric', value: draft.washEvery ?? '' });

  const groupChips = chipGroup({
    options: GROUPS.map(g => ({ value: g.key, label: `${g.emoji} ${g.label}` })),
    selected: draft.group || null, allowNone: false,
    onChange: v => setGroup(v),
  });
  function setGroup(v) {
    draft.group = v;
    if (!typesFor(v).includes(draft.type)) draft.type = '';
    const g = GROUP[v];
    for (const k of Object.keys(draft.attrs)) if (!g.attrs.includes(k)) delete draft.attrs[k];
    for (const k of Object.keys(draft.measurements)) if (!g.measures.includes(k)) delete draft.measurements[k];
    touch();
    paintTypes(); paintAttrs(); paintMeasures(); paintSizes(); paintWashHint();
  }
  function paintTypes() {
    if (!draft.group) { typeBox.replaceChildren(h('p', { class: 'muted small' }, 'Pick a category first.')); return; }
    const cg = chipGroup({
      options: typesFor(draft.group), selected: draft.type || null,
      onChange: v => { draft.type = v || ''; touch(); paintWashHint(); },
    });
    cg.append(h('button', { class: 'chip add', type: 'button', onclick: addCustomType }, icon('plus', 14), 'Other type'));
    typeBox.replaceChildren(cg);
  }
  async function addCustomType() {
    const t = await askText({ title: 'Add a type', label: `A new type of ${GROUP[draft.group].label.toLowerCase()}`, placeholder: 'e.g. Kaftan, Ponchu, Pathani suit', ok: 'Add' });
    if (!t) return;
    const list = state.settings.customTypes[draft.group] || [];
    if (!typesFor(draft.group).some(x => x.toLowerCase() === t.toLowerCase())) {
      state.settings.customTypes[draft.group] = [...list, t];
      await saveSettings();
    }
    draft.type = typesFor(draft.group).find(x => x.toLowerCase() === t.toLowerCase()) || t;
    touch(); paintTypes(); paintWashHint();
  }

  function paintAttrs() {
    const g = GROUP[draft.group];
    if (!g) { attrsBox.replaceChildren(h('p', { class: 'muted small' }, 'Pick a category to see its details.')); return; }
    attrsBox.replaceChildren(...g.attrs.map(k => field(ATTRS[k].label, chipGroup({
      options: ATTRS[k].options, selected: draft.attrs[k] || null,
      onChange: v => { if (v) draft.attrs[k] = v; else delete draft.attrs[k]; touch(); },
    }))));
  }

  // ---------- colour ----------
  const colorChips = chipGroup({
    options: COLORS.map(([n]) => n), selected: draft.colors, multi: true, swatches: true,
    onChange: v => { draft.colors = v; colorNote.textContent = ''; touch(); },
  });

  // ---------- size ----------
  const sizeList = 'dl-size';
  const sizeInput = h('input', { class: 'input narrow', type: 'text', value: draft.size, list: sizeList, autocomplete: 'off', placeholder: 'M, 32, UK 6…' });
  sizeInput.addEventListener('input', () => { draft.size = sizeInput.value; touch(); });
  function paintSizes() {
    const sizes = GROUP[draft.group]?.sizes || [];
    sizeChipsBox.replaceChildren(); mount(sizeChipsBox, 
      h('datalist', { id: sizeList }, [...new Set([...sizes, ...distinct(i => i.size)])].map(v => h('option', { value: v }))),
      sizes.length ? h('div', { class: 'chips scroll mt6' }, sizes.map(s => h('button', { class: 'chip small', type: 'button', onclick: () => { sizeInput.value = s; draft.size = s; touch(); } }, s))) : null);
  }

  // ---------- where it's from ----------
  const sourceBox = h('div');
  const sourceChips = chipGroup({
    options: SOURCES.map(s => ({ value: s.key, label: s.label })), selected: draft.source.mode || null,
    onChange: v => { draft.source.mode = v || ''; touch(); paintSource(); },
  });
  function bind(el, set) { el.addEventListener('input', () => { set(el.value); touch(); }); return el; }
  function paintSource() {
    const s = draft.source;
    const m = s.mode;
    const siteTag = h('small', { class: 'hint' }, s.url ? `Detected: ${siteFromUrl(s.url)}` : '');
    const urlInput = bind(h('input', { class: 'input', type: 'url', inputmode: 'url', value: s.url, placeholder: 'https://www.myntra.com/…', autocomplete: 'off' }), v => {
      s.url = v.trim(); s.site = s.url ? siteFromUrl(s.url) : '';
      siteTag.textContent = s.url ? `Detected: ${s.site}` : '';
    });
    const dateInput = bind(h('input', { class: 'input narrow', type: 'date', value: s.date, max: new Date().toISOString().slice(0, 10) }), v => { s.date = v; });
    const storeList = 'dl-store';
    const storeInput = bind(h('input', { class: 'input', type: 'text', value: s.store, list: storeList, autocomplete: 'off', placeholder: m === 'tailor' ? 'Tailor’s name' : 'e.g. Lajpat Nagar market, Westside, Zudio' }), v => { s.store = v; });
    const placeInput = bind(h('input', { class: 'input', type: 'text', value: s.place, autocomplete: 'off', placeholder: 'Area / city (optional)' }), v => { s.place = v; });
    const fromInput = bind(h('input', { class: 'input', type: 'text', value: s.from, autocomplete: 'off', placeholder: 'Who gave it?' }), v => { s.from = v; });
    const stores = h('datalist', { id: storeList }, distinct(i => (i.source?.mode === m ? i.source.store : '')).map(v => h('option', { value: v })));
    const parts = [];
    if (m === 'online') parts.push(field('Product link', h('div', {}, urlInput, siteTag), 'Paste the link from Myntra, AJIO, Amazon… The app can open it later.'));
    if (m === 'shop') parts.push(field('Shop / market', h('div', {}, storeInput, stores)), field('Area / city', placeInput));
    if (m === 'tailor') parts.push(field('Tailor', h('div', {}, storeInput, stores), 'Note where the fabric came from in Notes.'));
    if (m === 'gift') parts.push(field('Gift from', fromInput));
    if (m) parts.push(field(m === 'gift' ? 'Received on' : 'Bought on', dateInput, 'Optional, an approximate date is fine.'));
    if (m && m !== 'online') parts.push(field('Link (if you find it online)', h('div', {}, urlInput, siteTag), 'Bought offline? If the same product is on Myntra or another site, paste the link.'));
    sourceBox.replaceChildren(...parts);
  }
  const priceInput = bind(h('input', { class: 'input narrow', type: 'number', min: 0, inputmode: 'numeric', value: draft.price ?? '', placeholder: '₹' }), v => { draft.price = v === '' ? null : Math.max(0, Number(v)); });
  const brandInput = bind(h('input', { class: 'input', type: 'text', value: draft.brand, list: 'dl-brand', autocomplete: 'off', placeholder: 'e.g. Libas, H&M, local' }), v => { draft.brand = v; nameInput.placeholder = displayName({ ...draft, name: '' }); });

  // ---------- location ----------
  const locs = distinct(i => i.location);
  const locInput = bind(h('input', { class: 'input', type: 'text', value: draft.location, list: 'dl-loc', autocomplete: 'off', placeholder: 'e.g. Bedroom cupboard, top shelf left' }), v => { draft.location = v; });

  // ---------- measurements ----------
  function paintMeasures() {
    const g = GROUP[draft.group];
    const keys = g?.measures || [];
    if (!keys.length) { measuresBox.replaceChildren(h('p', { class: 'muted small' }, g ? 'No measurements needed for this category.' : 'Pick a category first.')); return; }
    const unit = state.settings.unit;
    const unitChips = chipGroup({
      options: [{ value: 'cm', label: 'cm' }, { value: 'in', label: 'inches' }], selected: unit, allowNone: false, wrap: false,
      onChange: async v => { state.settings.unit = v; await saveSettings(); paintMeasures(); },
    });
    measuresBox.replaceChildren(
      h('div', { class: 'row gap8 mb8' }, h('span', { class: 'muted small' }, 'Units'), unitChips),
      h('div', { class: 'measure-grid' }, keys.map(k => {
        const inp = h('input', { class: 'input', type: 'number', min: 0, step: '0.5', inputmode: 'decimal', value: fromCm(draft.measurements[k], unit), placeholder: unit });
        inp.addEventListener('input', () => {
          const cm = toCm(inp.value, state.settings.unit);
          if (cm && cm > 0) draft.measurements[k] = cm; else delete draft.measurements[k];
          touch();
        });
        return h('label', { class: 'field' }, h('span', { class: 'field-label' }, MEASURES[k].label), inp, h('small', { class: 'hint' }, MEASURES[k].tip));
      })),
      h('p', { class: 'muted small' }, 'Product pages on Myntra and AJIO have a size chart. You can copy the numbers for your size from there.'));
  }

  // ---------- wear & wash ----------
  const wearsInput = bind(h('input', { class: 'input narrow', type: 'number', min: 0, inputmode: 'numeric', value: draft.wears || 0 }), v => {
    draft.wears = Math.max(0, parseInt(v || '0', 10) || 0);
  });
  const washChips = chipGroup({
    options: WASH_STATES.map(s => ({ value: s.key, label: s.label })), selected: draft.wash.state, allowNone: false,
    onChange: v => { draft.wash.state = v; draft.wash.auto = false; if (v === 'clean') draft.wash.since = 0; if (v === 'worn' && !draft.wash.since) draft.wash.since = 1; touch(); },
  });
  const washHint = h('small', { class: 'hint' });
  washInput.addEventListener('input', () => { draft.washEvery = washInput.value === '' ? null : Math.max(0, parseInt(washInput.value, 10) || 0); touch(); paintWashHint(); });
  function paintWashHint() {
    const def = defaultWashEvery(draft.group, draft.type);
    washInput.placeholder = String(def);
    const eff = washEveryOf(draft);
    washHint.textContent = eff > 0
      ? `After ${eff} ${eff === 1 ? 'wear' : 'wears'} it moves to “Needs wash” by itself. Leave empty for the default (${def}). 0 = never.`
      : `No automatic reminder. Leave empty for the default (${def}).`;
  }

  // ---------- condition ----------
  const f = draft.flags;
  const alterNote = bind(h('input', { class: 'input', type: 'text', value: f.alterNote, placeholder: 'What needs altering? e.g. shorten length 2 inch' }), v => { f.alterNote = v; });
  const repairNote = bind(h('input', { class: 'input', type: 'text', value: f.repairNote, placeholder: 'What needs repair? e.g. zip stuck' }), v => { f.repairNote = v; });
  alterNote.hidden = !f.alter;
  repairNote.hidden = !f.repair;
  const toggle = (label, hint, get, set, extra) => {
    const sw = h('button', { class: 'switch' + (get() ? ' on' : ''), type: 'button', role: 'switch', 'aria-checked': get() ? 'true' : 'false', 'aria-label': label });
    sw.addEventListener('click', () => { set(!get()); sw.classList.toggle('on', get()); sw.setAttribute('aria-checked', get() ? 'true' : 'false'); if (extra) extra.hidden = !get(); touch(); });
    sw.append(h('span', {}));
    return h('div', { class: 'toggle-row' }, h('div', { class: 'grow' }, h('strong', {}, label), hint ? h('small', { class: 'hint' }, hint) : null, extra), sw);
  };

  const notes = bind(h('textarea', { class: 'input', rows: 3, placeholder: 'Anything else: fabric from where, matching dupatta, goes well with…' }), v => { draft.notes = v; });
  notes.value = draft.notes;

  // ---------- layout ----------
  const saveBtn = h('button', { class: 'btn primary grow', type: 'button', onclick: () => save(false) }, icon('check'), 'Save');
  const nextBtn = isNew ? h('button', { class: 'btn grow', type: 'button', onclick: () => save(true) }, 'Save & add next') : null;
  const groupSection = section('What is it?', field('Category', groupChips), field('Type', typeBox),
    field('Name', nameInput, 'Optional. Leave empty and the app names it from colour and type.'));

  mount(root, 
    h('header', { class: 'bar' },
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Back', onclick: () => goBack(isNew ? '#/' : '#/item/' + draft.id) }, icon('back', 22)),
      h('div', { class: 'bar-title' }, isNew ? 'Add item' : 'Edit item'),
      h('span', { class: 'spacer' })),
    preset ? h('div', { class: 'banner session' }, icon('sparkle', 18),
      h('div', { class: 'banner-text' }, h('strong', {}, 'Adding items in a row'),
        h('span', {}, [GROUP[preset.group]?.label, preset.location && `kept at “${preset.location}”`, preset.source?.store].filter(Boolean).join(' · ') + ' carried over')),
      h('div', { class: 'banner-actions' }, h('button', { class: 'btn small', type: 'button', onclick: () => { nextPreset = null; dirty = false; navigate('#/add', { replace: true }); } }, 'Start fresh'))) : null,
    section('Photos', photoGrid, camInput, galInput,
      h('p', { class: 'muted small' }, 'Your own photo, or a product photo saved from the website. The first photo is the cover.')),
    groupSection,
    section('Colour', colorChips, colorNote),
    section('Where is it kept?', field('Location', h('div', {}, locInput, h('datalist', { id: 'dl-loc' }, locs.map(v => h('option', { value: v }))),
      locs.length ? h('div', { class: 'chips scroll mt6' }, locs.slice(0, 15).map(l => h('button', { class: 'chip small', type: 'button', onclick: () => { locInput.value = l; draft.location = l; touch(); } }, icon('pin', 13), l))) : null),
    'Optional. A rough note is fine for now, like “black suitcase” or “mum’s almirah”.')),
    section('Details', h('p', { class: 'muted small' }, 'Fill what you know. These are the filters you can search with later.'), attrsBox),
    section('Occasion & season',
      field('Occasion', chipGroup({ options: OCCASIONS, selected: draft.occasions, multi: true, onChange: v => { draft.occasions = v; touch(); } })),
      field('Season', chipGroup({ options: SEASONS, selected: draft.seasons, multi: true, onChange: v => { draft.seasons = v; touch(); } }))),
    section('Brand, size & price',
      field('Brand', h('div', {}, brandInput, h('datalist', { id: 'dl-brand' }, distinct(i => i.brand).map(v => h('option', { value: v }))))),
      h('div', { class: 'row gap12 wrap' }, field('Size', h('div', {}, sizeInput)), field('Price (₹)', priceInput)),
      sizeChipsBox),
    section('Where it’s from', sourceChips, sourceBox),
    section('Wear & wash',
      field('Times worn so far', wearsInput, isNew ? 'A rough guess is fine. After this, tap “Wore it today” on the item.' : null),
      field('Wash status', washChips),
      field('Remind to wash after every … wears', washInput, null), washHint),
    section('Condition',
      toggle('New, tags still on', 'Clears itself the first time you wear it', () => f.newTags, v => { f.newTags = v; }),
      toggle('Needs alteration', null, () => f.alter, v => { f.alter = v; }, alterNote),
      toggle('Needs repair', null, () => f.repair, v => { f.repair = v; }, repairNote),
      toggle('Favourite', null, () => draft.favorite, v => { draft.favorite = v; })),
    h('details', { class: 'form-section collapsible', open: Object.keys(draft.measurements).length ? true : null },
      h('summary', {}, h('h2', {}, 'Measurements'), h('span', { class: 'muted small' }, 'optional, used later for “how it looks on me”')),
      measuresBox),
    section('Notes', notes),
    h('div', { class: 'form-foot' }, isNew ? null : h('button', { class: 'btn', type: 'button', onclick: () => goBack('#/item/' + draft.id) }, 'Cancel'), nextBtn, saveBtn),
  );

  paintTypes(); paintAttrs(); paintMeasures(); paintSizes(); paintSource(); paintWashHint();

  async function save(addNext) {
    if (processing > 0) { toast('Wait a moment, the photo is still loading'); return; }
    if (!draft.group) {
      toast('Pick a category first');
      groupSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    saveBtn.disabled = true; if (nextBtn) nextBtn.disabled = true;
    try {
      for (const [pid, p] of pending) if (draft.photoIds.includes(pid)) await savePhoto(pid, draft.id, p.full, p.thumb);
      if (removed.size) await deletePhotos([...removed]);
      draft.name = draft.name.trim();
      draft.brand = draft.brand.trim();
      draft.size = draft.size.trim();
      draft.location = draft.location.trim();
      draft.source.url = (draft.source.url || '').trim();
      if (draft.source.url && !draft.source.site) draft.source.site = siteFromUrl(draft.source.url);
      if (draft.wears < (draft.wearLog?.length || 0)) {
        draft.wearLog = draft.wears === 0 ? [] : draft.wearLog.slice(-draft.wears);
        draft.lastWorn = draft.wearLog[draft.wearLog.length - 1] || '';
      }
      await saveItem(draft);
      for (const p of pending.values()) URL.revokeObjectURL(p.url);
      dirty = false;
      setLeaveGuard(null);
      if (addNext) {
        nextPreset = {
          group: draft.group, location: draft.location, seasons: [...draft.seasons],
          source: { mode: draft.source.mode, store: draft.source.store, place: draft.source.place, url: '', site: '', from: '', date: draft.source.date },
        };
        toast(`Saved “${displayName(draft)}”. Next one!`);
        navigate('#/add', { replace: true });
      } else {
        nextPreset = null;
        toast('Saved');
        if (isNew) navigate('#/item/' + draft.id, { replace: true });
        else goBack('#/item/' + draft.id);
      }
    } catch (e) {
      console.error(e);
      toast('Could not save: ' + (e.message || 'storage error'));
      saveBtn.disabled = false; if (nextBtn) nextBtn.disabled = false;
    }
  }
}

function section(title, ...kids) {
  return h('section', { class: 'form-section' }, h('h2', {}, title), ...kids);
}
let fieldSeq = 0;
// A labelled form row. The label is tied to its input (or chip group) for screen readers.
function field(label, control, hint) {
  const id = 'fl-' + (++fieldSeq);
  const target = control.matches?.('input, textarea, select') ? control : control.querySelector?.(':scope > input, :scope > textarea');
  if (target) target.setAttribute('aria-labelledby', id);
  else if (control.classList?.contains('chips')) { control.setAttribute('role', 'group'); control.setAttribute('aria-labelledby', id); }
  return h('div', { class: 'field' }, h('span', { class: 'field-label', id }, label), control, hint ? h('small', { class: 'hint' }, hint) : null);
}

return { renderEdit };
})();

// ---- js/views/care.js ----
__m['js/views/care.js'] = (() => {
// Care: laundry, tailor, repairs and lent-out items in one place.
const { state, displayName, washEveryOf, isActive, distinct, todayISO } = __m['js/store.js'];
const { h, mount, icon, navigate, thumbEl, relDays, plural, askText } = __m['js/ui.js'];
const { washTo, act } = __m['js/actions.js'];

function renderCare(root) {
  const items = state.items.filter(isActive);
  const needs = items.filter(i => i.wash.state === 'needs_wash');
  const laundry = items.filter(i => i.wash.state === 'laundry');
  const tailor = items.filter(i => i.flags.tailor);
  const alter = items.filter(i => i.flags.alter && !i.flags.tailor);
  const repair = items.filter(i => i.flags.repair);
  const lent = items.filter(i => i.flags.lent);
  const worn = items.filter(i => i.wash.state === 'worn');

  const row = (i, meta, actions) => h('div', { class: 'list-row' },
    h('button', { class: 'list-main', type: 'button', onclick: () => navigate('#/item/' + i.id) },
      thumbEl(i, 'list-thumb'),
      h('div', { class: 'list-text' }, h('strong', {}, displayName(i)), h('small', { class: 'muted' }, meta.filter(Boolean).join(' · ')))),
    h('div', { class: 'list-actions' }, actions));
  const btn = (label, fn, primary) => h('button', { class: 'btn small' + (primary ? ' primary' : ''), type: 'button', onclick: fn }, label);

  const block = (title, list, bulk, render, hint) => list.length ? h('section', { class: 'care-block' },
    h('div', { class: 'care-head' }, h('h2', {}, title, h('span', { class: 'chip-count' }, list.length)), bulk),
    hint ? h('p', { class: 'muted small' }, hint) : null,
    list.map(render)) : null;

  const sections = [
    block('Needs wash', needs,
      h('button', { class: 'btn small primary', type: 'button', onclick: () => washTo(needs, 'laundry') }, 'Put all in wash'),
      i => row(i, [i.wash.since ? `worn ${plural(i.wash.since, 'time')} since wash` : null, i.location], [
        btn('In wash', () => washTo([i], 'laundry')),
        btn('Clean', () => washTo([i], 'clean')),
      ])),
    block('In wash / laundry', laundry,
      h('button', { class: 'btn small primary', type: 'button', onclick: () => washTo(laundry, 'clean') }, 'All back, clean'),
      i => row(i, [i.wash.sentAt ? `since ${relDays(i.wash.sentAt)}` : null, i.attrs?.care === 'Dry clean only' ? 'dry clean' : null], [
        btn('Clean', () => washTo([i], 'clean'), true),
      ])),
    block('At the tailor', tailor, null,
      i => row(i, [i.flags.tailorName, i.flags.tailorSince ? `given ${relDays(i.flags.tailorSince)}` : null, i.flags.alterNote], [
        btn('Back, done', () => act([i], 'Back from tailor, alteration done', x => { x.flags.tailor = false; x.flags.alter = false; }), true),
      ])),
    block('Needs alteration', alter, null,
      i => row(i, [i.flags.alterNote || 'No note', i.flags.newTags ? 'new' : null], [
        btn('Give to tailor', async () => {
          const name = await askText({ title: 'Given to which tailor?', label: 'Tailor (optional)', suggestions: distinct(x => x.flags.tailorName), ok: 'Mark at tailor' });
          if (name !== null) act([i], 'Marked at tailor', x => { x.flags.tailor = true; x.flags.tailorName = name; x.flags.tailorSince = todayISO(); });
        }),
        btn('Done', () => act([i], 'Alteration done', x => { x.flags.alter = false; })),
      ])),
    block('Needs repair', repair, null,
      i => row(i, [i.flags.repairNote || 'No note'], [
        btn('Fixed', () => act([i], 'Marked repaired', x => { x.flags.repair = false; })),
      ])),
    block('Lent out', lent, null,
      i => row(i, [i.flags.lentTo && `to ${i.flags.lentTo}`, i.flags.lentSince && relDays(i.flags.lentSince)], [
        btn('Returned', () => act([i], 'Marked returned', x => { x.flags.lent = false; })),
      ])),
    block('Worn, can wear again', worn, null,
      i => {
        const every = washEveryOf(i);
        return row(i, [every > 0 ? `${i.wash.since}/${every} wears before wash` : `worn ${plural(i.wash.since || 0, 'time')}`, i.lastWorn && `last ${relDays(i.lastWorn)}`], [
          btn('Needs wash', () => washTo([i], 'needs_wash')),
        ]);
      }, 'Clothes you wore but can wear again before washing (jeans, jackets…). Move one to “Needs wash” whenever you like.'),
  ].filter(Boolean);

  mount(root, 
    h('header', { class: 'page-head' }, h('div', { class: 'title-row' }, h('h1', {}, 'Care'), h('span', { class: 'spacer' }))),
    h('div', { class: 'stat-row' },
      stat(needs.length, 'need wash', 'wash'),
      stat(laundry.length, 'in wash', 'laundry'),
      stat(tailor.length + alter.length + repair.length, 'alter / repair', 'alter'),
      stat(lent.length, 'lent out', 'lent')),
    sections.length ? sections : h('div', { class: 'empty' }, h('div', { class: 'empty-art' }, '✨'), h('h2', {}, 'All clean and sorted'),
      h('p', {}, 'When you mark clothes as worn, needing a wash, at the tailor or lent out, they show up here.')));
}

function stat(n, label, kind) {
  return h('div', { class: 'stat s-' + kind }, h('strong', {}, String(n)), h('small', {}, label));
}

return { renderCare };
})();

// ---- js/views/insights.js ----
__m['js/views/insights.js'] = (() => {
// Insights: what you own, what you forget, what you wear most, cost per wear.
const { state, isActive, isReady, isForgotten, displayName, costPerWear, sortItems } = __m['js/store.js'];
const { GROUPS } = __m['js/taxonomy.js'];
const { h, mount, navigate, thumbEl, money, plural, relDays, swatch } = __m['js/ui.js'];

function renderInsights(root) {
  const active = state.items.filter(isActive);
  const retired = state.items.filter(i => !isActive(i));
  mount(root, h('header', { class: 'page-head' }, h('div', { class: 'title-row' }, h('h1', {}, 'Insights'))));
  if (!active.length) {
    mount(root, h('div', { class: 'empty' }, h('div', { class: 'empty-art' }, '📊'), h('h2', {}, 'Nothing to show yet'),
      h('p', {}, 'Add a few items and mark what you wear. This page then shows what you forget, what you love, and the cost per wear.')));
    return;
  }

  const spent = active.reduce((s, i) => s + (i.price > 0 ? i.price : 0), 0);
  const ready = active.filter(isReady).length;
  const forgotten = sortItems(active.filter(i => isReady(i) && isForgotten(i)), 'worn_oldest');
  const neverWorn = active.filter(i => !(i.wears > 0));
  const most = sortItems(active.filter(i => i.wears > 0), 'most_worn').slice(0, 5);
  const cpw = sortItems(active.filter(i => costPerWear(i) !== null), 'cpw').slice(0, 5);

  const goCloset = (filters, view = 'all') => {
    state.ui.view = view;
    state.ui.q = '';
    state.ui.filters = Object.fromEntries(Object.entries(filters).map(([k, v]) => [k, new Set([v])]));
    navigate('#/');
  };

  const byGroup = GROUPS.map(g => ({ g, n: active.filter(i => i.group === g.key).length })).filter(x => x.n);
  const maxG = Math.max(...byGroup.map(x => x.n));
  const colorCounts = new Map();
  active.forEach(i => (i.colors || []).forEach(c => colorCounts.set(c, (colorCounts.get(c) || 0) + 1)));
  const colors = [...colorCounts.entries()].sort((a, b) => b[1] - a[1]);
  const reasons = new Map();
  retired.forEach(i => reasons.set(i.retired?.reason || 'Other', (reasons.get(i.retired?.reason || 'Other') || 0) + 1));

  mount(root, 
    h('div', { class: 'stat-row' },
      tile(active.length, 'items'), tile(ready, 'ready to wear'), tile(neverWorn.length, 'not worn yet'),
      spent ? tile(money(spent), 'spent (where price added)') : null),

    h('section', { class: 'card-box' }, h('h3', {}, 'By category'),
      h('div', { class: 'bars' }, byGroup.map(({ g, n }) => h('button', { class: 'bar-row', type: 'button', onclick: () => goCloset({ group: g.label }) },
        h('span', { class: 'bar-label' }, `${g.emoji} ${g.label}`),
        h('span', { class: 'bar-track' }, h('span', { class: 'bar-fill', style: { width: `${(n / maxG) * 100}%` } })),
        h('span', { class: 'bar-n' }, String(n)))))),

    strip('Forgotten: not worn in 60+ days', forgotten, i => i.lastWorn ? `last worn ${relDays(i.lastWorn)}` : 'not worn since added',
      'Clothes that are clean and available but haven’t been worn in two months. This fills up once you have been using the app for a while.',
      () => { state.ui.view = 'forgotten'; state.ui.filters = {}; state.ui.q = ''; navigate('#/'); }),

    strip('Not worn yet', neverWorn, i => i.flags.newTags ? 'tags on' : 'no wears recorded', null,
      () => { state.ui.view = 'all'; state.ui.q = ''; state.ui.filters = {}; state.ui.sort = 'least_worn'; navigate('#/'); }),

    most.length ? h('section', { class: 'card-box' }, h('h3', {}, 'Most worn'),
      most.map(i => listRow(i, `${plural(i.wears, 'wear')} · last ${relDays(i.lastWorn)}`))) : null,

    cpw.length ? h('section', { class: 'card-box' }, h('h3', {}, 'Highest cost per wear'),
      h('p', { class: 'muted small' }, 'Price ÷ times worn. Wear these more to get your money’s worth.'),
      cpw.map(i => listRow(i, `${money(Math.round(costPerWear(i)))} per wear · ${money(i.price)} · ${plural(i.wears || 0, 'wear')}`))) : null,

    colors.length ? h('section', { class: 'card-box' }, h('h3', {}, 'Colours you own'),
      h('div', { class: 'chips wrap' }, colors.map(([c, n]) => h('button', { class: 'chip', type: 'button', onclick: () => goCloset({ colors: c }) }, swatch(c), c, h('span', { class: 'chip-count' }, n))))) : null,

    retired.length ? h('section', { class: 'card-box' }, h('h3', {}, `Retired (${retired.length})`),
      h('div', { class: 'chips wrap' }, [...reasons.entries()].map(([r, n]) => h('span', { class: 'chip static' }, r, h('span', { class: 'chip-count' }, n)))),
      h('button', { class: 'link-btn small mt8', type: 'button', onclick: () => { state.ui.view = 'retired'; state.ui.filters = {}; navigate('#/'); } }, 'See retired items')) : null,
  );
}

function tile(v, label) {
  return h('div', { class: 'stat' }, h('strong', {}, String(v)), h('small', {}, label));
}

function listRow(i, meta) {
  return h('button', { class: 'list-main', type: 'button', onclick: () => navigate('#/item/' + i.id) },
    thumbEl(i, 'list-thumb'), h('div', { class: 'list-text' }, h('strong', {}, displayName(i)), h('small', { class: 'muted' }, meta)));
}

function strip(title, list, meta, hint, onAll) {
  return h('section', { class: 'card-box' },
    h('div', { class: 'care-head' }, h('h3', {}, title, h('span', { class: 'chip-count' }, list.length)),
      list.length > 10 ? h('button', { class: 'link-btn small', type: 'button', onclick: onAll }, 'See all') : null),
    list.length
      ? h('div', { class: 'strip' }, list.slice(0, 10).map(i => h('button', { class: 'mini-card', type: 'button', onclick: () => navigate('#/item/' + i.id) },
        thumbEl(i, 'mini-img'), h('span', { class: 'mini-name' }, displayName(i)), h('small', { class: 'muted' }, meta(i)))))
      : h('p', { class: 'muted small' }, hint || 'Nothing here.'));
}

return { renderInsights };
})();

// ---- js/views/settings.js ----
__m['js/views/settings.js'] = (() => {
// More: backup & restore, install help, storage, locations, custom types, delete everything.
const db = __m['js/db.js'];
const { state, saveSettings, saveItems, resetPhotoCache } = __m['js/store.js'];
const { GROUP } = __m['js/taxonomy.js'];
const { h, mount, icon, choose, confirmDialog, askText, toast, chipGroup, refresh, fmtDate, plural } = __m['js/ui.js'];
const { exportBackup, importBackup } = __m['js/backup.js'];

const APP_VERSION = '1.0 · Phase 1';

function renderSettings(root) {
  const s = state.settings;
  const lastBackup = s.lastBackupAt ? fmtDate(new Date(s.lastBackupAt).toISOString().slice(0, 10)) : 'never';
  const storageLine = h('p', { class: 'muted small' }, 'Checking storage…');
  showStorage(storageLine);

  const fileInput = h('input', { type: 'file', accept: '.zip,application/zip', hidden: true });
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0];
    fileInput.value = '';
    if (!file) return;
    const mode = await choose('Restore backup', [
      { label: 'Add to what’s on this phone', value: 'merge', icon: 'plus', hint: 'Items with the same id are updated' },
      { label: 'Replace everything on this phone', value: 'replace', icon: 'restore', danger: true, hint: 'Current items and photos are deleted first' },
    ], { message: `File: ${file.name} (${(file.size / 1048576).toFixed(1)} MB)` });
    if (!mode) return;
    if (mode === 'replace' && state.items.length) {
      const ok = await confirmDialog(`This deletes the ${plural(state.items.length, 'item')} currently on this phone and replaces them with the backup.`, { title: 'Replace everything?', ok: 'Replace', danger: true });
      if (!ok) return;
    }
    try {
      toast('Restoring…', { duration: 60000 });
      const r = await importBackup(file, mode, msg => toast(msg, { duration: 60000 }));
      toast(`Restored ${plural(r.items, 'item')} and ${plural(r.photos, 'photo')}`);
      refresh();
    } catch (e) {
      console.error(e);
      toast(e.message || 'Could not restore this file', { duration: 6000 });
    }
  });

  const locations = new Map();
  state.items.forEach(i => { const l = (i.location || '').trim(); if (l) locations.set(l, (locations.get(l) || 0) + 1); });
  const custom = Object.entries(s.customTypes || {}).flatMap(([g, list]) => list.map(t => ({ g, t })));

  mount(root, 
    h('header', { class: 'page-head' }, h('div', { class: 'title-row' }, h('h1', {}, 'More'))),

    h('section', { class: 'card-box' },
      h('h3', {}, icon('download', 18), ' Backup'),
      h('p', {}, 'Everything is stored only on this phone, so nothing is uploaded anywhere. If the phone is lost or the browser data is cleared, it’s gone. Save a backup now and then. It’s one file with all details and photos. Keep it in Google Drive, iCloud Drive, or send it to yourself.'),
      h('p', { class: 'muted small' }, `Last backup: ${lastBackup}${s.changesSinceBackup ? ` · ${plural(s.changesSinceBackup, 'change')} since` : ''}`),
      h('div', { class: 'row wrap gap8' },
        h('button', { class: 'btn primary', type: 'button', onclick: doBackup }, icon('download', 18), 'Save backup'),
        h('button', { class: 'btn', type: 'button', onclick: () => fileInput.click() }, icon('upload', 18), 'Restore from backup')),
      fileInput,
      h('p', { class: 'muted small' }, 'The same file moves your wardrobe to a new phone: open the app there and restore.')),

    h('section', { class: 'card-box' },
      h('h3', {}, icon('info', 18), ' Install on your phone'),
      h('p', {}, 'Installing puts an icon on your home screen, opens full-screen, works offline and keeps your data from being cleared.'),
      h('div', { class: 'howto' },
        h('div', {}, h('strong', {}, 'iPhone (Safari): '), 'tap Share ', icon('share', 15), ' → “Add to Home Screen”. Then always open it from the icon. Safari and the home-screen app keep separate data.'),
        h('div', {}, h('strong', {}, 'Android (Chrome): '), 'tap ⋮ → “Install app” or “Add to Home screen”.'))),

    h('section', { class: 'card-box' },
      h('h3', {}, icon('box', 18), ' Storage'), storageLine),

    h('section', { class: 'card-box' },
      h('h3', {}, icon('ruler', 18), ' Measurement units'),
      chipGroup({ options: [{ value: 'cm', label: 'Centimetres' }, { value: 'in', label: 'Inches' }], selected: s.unit, allowNone: false, onChange: async v => { s.unit = v; await saveSettings(); toast('Units updated'); } })),

    h('section', { class: 'card-box' },
      h('h3', {}, icon('pin', 18), ' Locations'),
      locations.size
        ? h('div', { class: 'simple-list' }, [...locations.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([l, n]) =>
          h('button', { class: 'simple-row', type: 'button', onclick: () => renameLocation(l) }, h('span', { class: 'grow' }, l), h('span', { class: 'muted small' }, plural(n, 'item')), icon('edit', 16, 'muted'))))
        : h('p', { class: 'muted small' }, 'No locations yet. Add them on items and they’ll be listed here.'),
      locations.size ? h('p', { class: 'muted small' }, 'Tap a location to rename it on every item, for example after you label your shelves.') : null),

    custom.length ? h('section', { class: 'card-box' },
      h('h3', {}, icon('tag', 18), ' Your own types'),
      h('div', { class: 'simple-list' }, custom.map(({ g, t }) => h('div', { class: 'simple-row' },
        h('span', { class: 'grow' }, t, h('small', { class: 'muted' }, ` · ${GROUP[g]?.label || g}`)),
        h('button', { class: 'link-btn small', type: 'button', onclick: async () => {
          s.customTypes[g] = s.customTypes[g].filter(x => x !== t);
          await saveSettings(); refresh();
        } }, 'Remove'))))) : null,

    h('section', { class: 'card-box danger-zone' },
      h('h3', {}, icon('trash', 18), ' Delete everything'),
      h('p', { class: 'muted small' }, 'Removes all items and photos from this phone. Save a backup first if you might want them back.'),
      h('button', { class: 'btn danger', type: 'button', onclick: wipe }, 'Delete all data')),

    h('p', { class: 'muted small center' }, `Wardrobe ${APP_VERSION}. Your data never leaves this device.`),
  );
}

async function doBackup() {
  if (!state.items.length) { toast('Nothing to back up yet'); return; }
  toast('Preparing backup…', { duration: 30000 });
  try {
    const r = await exportBackup();
    if (r.saved) toast(`Backup ready: ${plural(r.items, 'item')}, ${plural(r.photos, 'photo')} (${(r.size / 1048576).toFixed(1)} MB)`, { duration: 6000 });
    else toast('Backup cancelled');
    refresh();
  } catch (e) {
    console.error(e);
    toast('Backup failed: ' + (e.message || 'unknown error'), { duration: 6000 });
  }
}

async function renameLocation(oldName) {
  const v = await askText({ title: 'Rename location', label: `Rename “${oldName}” on every item`, value: oldName, ok: 'Rename' });
  if (v === null || v === oldName) return;
  const items = state.items.filter(i => (i.location || '').trim() === oldName);
  items.forEach(i => { i.location = v; });
  await saveItems(items);
  toast(`Updated ${plural(items.length, 'item')}`);
  refresh();
}

async function wipe() {
  const typed = await askText({ title: 'Delete all data?', label: `This deletes ${plural(state.items.length, 'item')} and all photos from this phone and cannot be undone. Type DELETE to confirm.`, placeholder: 'DELETE', ok: 'Delete everything' });
  if (typed !== 'DELETE') { if (typed !== null) toast('Not deleted. You need to type DELETE.'); return; }
  await db.clear('items'); await db.clear('photos'); await db.clear('thumbs');
  resetPhotoCache();
  state.items = [];
  state.ui.selected.clear();
  toast('All data deleted');
  refresh();
}

async function showStorage(el) {
  try {
    const est = await navigator.storage?.estimate?.();
    const persisted = await navigator.storage?.persisted?.();
    const used = est?.usage ? `${(est.usage / 1048576).toFixed(1)} MB used` : '';
    const photos = state.items.reduce((n, i) => n + i.photoIds.length, 0);
    el.replaceChildren(
      `${plural(state.items.length, 'item')}, ${plural(photos, 'photo')}${used ? ' · ' + used : ''}. `,
      persisted ? 'Protected from automatic clean-up.' : 'Not yet protected from clean-up. Install the app on your home screen to protect it.');
    if (!persisted && navigator.storage?.persist && state.items.length) {
      const granted = await navigator.storage.persist();
      if (granted) el.append(' (Now protected.)');
    }
  } catch {
    el.textContent = `${plural(state.items.length, 'item')} stored on this device.`;
  }
}

return { renderSettings };
})();

// ---- js/main.js ----
__m['js/main.js'] = (() => {
// App shell: loads data, routes between screens, draws the tab bar.
const { load } = __m['js/store.js'];
const { h, icon, navigate, canLeave } = __m['js/ui.js'];
const { renderCloset } = __m['js/views/closet.js'];
const { renderItem } = __m['js/views/item.js'];
const { renderEdit } = __m['js/views/edit.js'];
const { renderCare } = __m['js/views/care.js'];
const { renderInsights } = __m['js/views/insights.js'];
const { renderSettings } = __m['js/views/settings.js'];

const view = document.getElementById('view');
const tabbar = document.getElementById('tabbar');

const TABS = [
  { hash: '#/', label: 'Closet', icon: 'hanger' },
  { hash: '#/care', label: 'Care', icon: 'washer' },
  { hash: '#/add', label: 'Add', icon: 'plus', add: true },
  { hash: '#/insights', label: 'Insights', icon: 'chart' },
  { hash: '#/more', label: 'More', icon: 'menu' },
];

const scrollMemo = new Map();
let lastHash = currentHash();

function currentHash() {
  const raw = location.hash;
  return !raw || raw === '#' ? '#/' : raw;
}

function route() {
  const hash = currentHash();
  const screen = h('div', { class: 'screen' });
  let m;
  const isForm = hash === '#/add' || hash.startsWith('#/edit/');
  document.body.classList.toggle('no-tabs', isForm);
  document.body.classList.remove('selecting');
  if (hash === '#/') renderCloset(screen);
  else if ((m = hash.match(/^#\/item\/(.+)$/))) renderItem(screen, decodeURIComponent(m[1]));
  else if (hash === '#/add') renderEdit(screen, null);
  else if ((m = hash.match(/^#\/edit\/(.+)$/))) renderEdit(screen, decodeURIComponent(m[1]));
  else if (hash === '#/care') renderCare(screen);
  else if (hash === '#/insights') renderInsights(screen);
  else if (hash === '#/more') renderSettings(screen);
  else renderCloset(screen);
  view.replaceChildren(screen);
  paintTabs(hash);
}

function paintTabs(hash) {
  const active = hash.startsWith('#/item/') ? '#/' : hash;
  tabbar.replaceChildren(...TABS.map(t => {
    const on = t.hash === active;
    return h('button', {
      class: 'tab' + (t.add ? ' tab-add' : '') + (on ? ' on' : ''), type: 'button',
      'aria-current': on ? 'page' : null,
      onclick: () => {
        if (on && t.hash === currentHash()) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
        navigate(t.hash);
      },
    }, icon(t.icon, t.add ? 26 : 22), h('span', {}, t.label));
  }));
}

window.addEventListener('hashchange', () => {
  const next = currentHash();
  if (!canLeave()) {               // e.g. back gesture with unsaved edits
    history.pushState(null, '', lastHash);
    return;
  }
  scrollMemo.set(lastHash, window.scrollY);
  lastHash = next;
  document.querySelectorAll('.sheet-overlay').forEach(el => el.remove());
  document.body.classList.remove('no-scroll');
  route();
  const y = next === '#/' ? scrollMemo.get(next) || 0 : 0;
  window.scrollTo(0, y);
});

window.addEventListener('app:refresh', () => {
  const y = window.scrollY;
  route();
  window.scrollTo(0, y);
});

async function boot() {
  try {
    await load();
  } catch (e) {
    console.error(e);
    view.replaceChildren(h('div', { class: 'empty' }, h('h2', {}, 'Could not open your wardrobe'),
      h('p', {}, 'This browser blocked local storage (private mode?). Open the app in a normal window. ' + (e.message || ''))));
    return;
  }
  if (!location.hash) history.replaceState(null, '', '#/');
  lastHash = currentHash();
  route();
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('sw.js').catch(() => { /* offline support is optional */ });
  }
}

boot();

return {  };
})();
