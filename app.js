// Wardrobe app, built 20261221-214014 from wardrobe/app (edit those files, then run: ruby build.rb)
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
  { key: 'ethnic', label: 'Ethnic wear', emoji: '🪷', types: ['Kurti', 'Kurta', 'Kurta set', 'Lehenga set', 'Salwar suit', 'Anarkali', 'Dress material (unstitched)', 'Saree', 'Blouse', 'Lehenga', 'Dupatta', 'Salwar', 'Churidar', 'Patiala', 'Sharara', 'Gharara', 'Ethnic skirt', 'Ethnic jacket', 'Nehru jacket', 'Sherwani', 'Dhoti'], attrs: ['ethnicLength', 'ethnicStyle', 'sleeve', 'neck', 'work', 'setContents', 'stitching', ...APPAREL], measures: ['length', 'chest', 'waist', 'hip', 'shoulder', 'sleeve', 'bottomLength'], wash: 2, washByType: { Lehenga: 4, Sherwani: 4, Dupatta: 3, 'Ethnic jacket': 6, 'Nehru jacket': 6, 'Dress material (unstitched)': 0 }, sizes: SZ_ALPHA },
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
  ui: { view: 'all', q: '', sort: 'recent', filters: {}, selecting: false, selected: new Set(), privateOpen: false },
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
    fit: null,             // try-on cut-out: { cutoutId, srcId, kind, body | anchors }
    set: '',               // name shared by the pieces of a set / co-ord (each piece is its own item)
    wholeSet: false,       // this entry is the whole set as sold; its pieces are separate items with the same set name
    code: '',              // your own label, e.g. the row ID in the wardrobe sheet (W016)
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
// Private items (innerwear, or anything marked private) appear only in More → Private.
// `private` is left out of new items on purpose: undefined means "not chosen yet", so an import may set it.
const isPrivate = i => i.private === true;
const visible = i => state.ui.privateOpen || !isPrivate(i);           // everywhere else in the app
const shown = i => (state.ui.privateOpen ? isPrivate(i) : !isPrivate(i)); // the closet list
const isReady = i => isActive(i) && (i.wash.state === 'clean' || i.wash.state === 'worn') && !i.flags.tailor && !i.flags.lent;

// Sets: one optional "whole set" entry (as sold, with the shop photos) next to its pieces, which are items of their own.
const piecesOf = name => (name ? state.items.filter(i => i.set === name && !i.wholeSet && isActive(i)) : []);
const wholeOf = name => (name ? state.items.find(i => i.set === name && i.wholeSet) : null);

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
  await syncWholeSets([item]);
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
  await syncWholeSets(items);
  markChanged();
}

// A whole-set entry shows its pieces' wash state: in the wash if any piece is, needs a wash if any piece does.
const WASH_RANK = { clean: 0, worn: 1, needs_wash: 2, laundry: 3 };
async function syncWholeSets(changed) {
  const touched = [];
  for (const name of new Set(changed.filter(i => i.set).map(i => i.set))) {
    const whole = wholeOf(name), pieces = piecesOf(name);
    if (!whole || !pieces.length) continue;
    const st = pieces.reduce((a, p) => ((WASH_RANK[p.wash.state] || 0) > WASH_RANK[a] ? p.wash.state : a), 'clean');
    if (whole.wash.state !== st) { whole.wash = { ...whole.wash, state: st, auto: false }; whole.updatedAt = Date.now(); touched.push(whole); }
  }
  if (touched.length) await db.putMany('items', touched.map(i => structuredClone(i)));
}

async function deleteItem(id) {
  const item = byId(id);
  if (!item) return;
  const ids = [...item.photoIds, ...(item.fit?.cutoutId ? [item.fit.cutoutId] : [])];
  await db.delMany('photos', ids);
  await db.delMany('thumbs', ids);
  ids.forEach(forgetPhotoUrls);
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
  { key: 'set', label: 'Set / co-ord', get: i => i.set ? [i.set] : [] },
  { key: 'brand', label: 'Brand', get: i => i.brand ? [i.brand.trim()] : [] },
  { key: 'size', label: 'Size', get: i => i.size ? [i.size.trim()] : [] },
  { key: 'location', label: 'Location', get: i => i.location ? [i.location.trim()] : [] },
  { key: 'source', label: 'Bought from', get: i => { const s = sourceLabel(i); return s ? [s] : []; } },
  { key: 'sourceMode', label: 'Bought how', get: i => { const m = SOURCES.find(s => s.key === i.source?.mode); return m ? [m.label] : []; } },
];
const FACET = Object.fromEntries(FACETS.map(f => [f.key, f]));

function haystack(i) {
  return [
    displayName(i), i.code, i.set, i.type, GROUP[i.group]?.label, i.brand, i.size, i.location, sourceLabel(i), i.source?.place, i.source?.from,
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
  return state.items.filter(i => shown(i) && v.test(i));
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

return { load, saveSettings, uid, todayISO, daysSince, newItem, normalize, washEveryOf, displayName, sourceLabel, addWear, removeWear, setWash, retire, restore, markChanged, saveItem, saveItems, syncWholeSets, deleteItem, byId, savePhoto, deletePhotos, cachedThumbUrl, thumbUrl, fullUrl, photoBlob, resetPhotoCache, isForgotten, matchesQuery, matchesFilters, viewItems, results, costPerWear, sortItems, facetCounts, activeFilterCount, distinct, typesFor, DEFAULT_SETTINGS, state, isActive, isPrivate, visible, shown, isReady, piecesOf, wholeOf, VIEWS, FACETS, FACET, SORTS };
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
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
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
  shuffle: '<path d="M3 7h3.5c4.5 0 6.5 10 11 10H21M3 17h3.5c1.6 0 2.8-1.3 3.8-3M14.2 10c1-1.7 2.2-3 3.8-3H21"/><path d="M18.5 4.5 21 7l-2.5 2.5M18.5 14.5 21 17l-2.5 2.5"/>',
  person: '<circle cx="12" cy="5" r="2.5"/><path d="M8 21v-6.5L6.5 14V9.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2V14L16 14.5V21M12 14.5V21"/>',
  outfit: '<path d="M9 3h6l1 3.5-2 1.2V10l4 10.5H6L10 10V7.7L8 6.5z"/>',
  move: '<path d="M12 3v18M3 12h18M12 3 9.5 5.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5"/>',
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
const { saveItems, addWear, removeWear, setWash, retire, restore, distinct, todayISO, piecesOf } = __m['js/store.js'];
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

// A whole-set entry stands for its pieces: wearing, washing or moving the set does the same to each piece.
function withPieces(items) {
  const all = new Map(items.map(i => [i.id, i]));
  for (const i of items) if (i.wholeSet) piecesOf(i.set).forEach(p => all.set(p.id, p));
  return [...all.values()];
}
const andPieces = (items, all) => (items.length === 1 && all.length > 1 ? `, with its ${plural(all.length - 1, 'piece')}` : '');

function wearOn(items, date = todayISO()) {
  const label = date === todayISO() ? 'worn today' : 'worn on ' + date;
  const all = withPieces(items);
  return act(all, `${what(items)}${items.length === 1 ? 'Marked ' : 'marked '}${label}${andPieces(items, all)}`, i => addWear(i, date));
}

function unwear(items) {
  const all = withPieces(items);
  return act(all, `${what(items)}Removed one wear${andPieces(items, all)}`, i => removeWear(i));
}

function washTo(items, st) {
  const all = withPieces(items);
  return act(all, `${what(items)}${WASH_LABEL[st]}${andPieces(items, all)}`, i => setWash(i, st));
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
  await act(withPieces(items), loc ? `${what(items)}Moved to “${loc}”` : `${what(items)}Location cleared`, i => { i.location = loc; });
  return true;
}

function setFlag(items, patch, message) {
  return act(items, message, i => Object.assign(i.flags, patch));
}

return { act, wearOn, unwear, washTo, retireFlow, restoreItems, moveFlow, setFlag };
})();

// ---- js/looks.js ----
__m['js/looks.js'] = (() => {
// Outfits and "me" (the body clothes are tried on). Stored on the phone next to the items.
const db = __m['js/db.js'];
const { state, uid, todayISO, byId, displayName, isActive, isReady, markChanged, piecesOf, deletePhotos, visible } = __m['js/store.js'];

const looks = { outfits: [], me: null };

async function loadLooks() {
  looks.outfits = (await db.get('kv', 'outfits')) || [];
  looks.me = (await db.get('kv', 'me')) || null;
}
async function saveOutfits() {
  await db.put('kv', looks.outfits, 'outfits');
  markChanged();
}
async function saveMe(me) {
  me.updatedAt = Date.now();
  looks.me = me;
  await db.put('kv', me, 'me');
  markChanged();
}
function defaultMe() {
  return { mode: 'dummy', heightCm: 160, bust: null, waist: null, hip: null, photoId: null, points: null, auto: false, updatedAt: 0 };
}
const meReady = () => !!(looks.me && looks.me.heightCm && (looks.me.mode === 'dummy' || (looks.me.photoId && looks.me.points)));

// ---------- slots: where each item goes in an outfit ----------
const SLOTS = [
  { key: 'outer', label: 'Layer', hint: 'Jacket, shrug, or a shirt worn open over a top' },
  { key: 'top', label: 'Top' },
  { key: 'one', label: 'Dress / one-piece', hint: 'Dress, jumpsuit, co-ord, suit, saree' },
  { key: 'bottom', label: 'Bottom' },
  { key: 'shoes', label: 'Footwear' },
  { key: 'bag', label: 'Bag' },
  { key: 'extras', label: 'Accessories', multi: true },
  { key: 'inner', label: 'Innerwear', hint: 'Shows under sheer clothes' },
];
const SLOT = Object.fromEntries(SLOTS.map(s => [s.key, s]));

const BAGS = new Set(['Handbag', 'Shoulder bag', 'Tote bag', 'Sling bag', 'Clutch', 'Backpack']);
const ETH_TOP = new Set(['Kurti', 'Kurta', 'Blouse']);
const ETH_BOTTOM = new Set(['Lehenga', 'Salwar', 'Churidar', 'Patiala', 'Sharara', 'Gharara', 'Ethnic skirt', 'Dhoti']);
const ETH_OUTER = new Set(['Ethnic jacket', 'Nehru jacket']);

function slotOf(i) {
  const t = i.type;
  switch (i.group) {
    case 'outer': return 'outer';
    case 'top': return 'top';
    case 'dress': case 'coord': return 'one';
    case 'bottom': return 'bottom';
    case 'lingerie': return 'inner';
    case 'foot': return 'shoes';
    case 'acc': return BAGS.has(t) ? 'bag' : 'extras';
    case 'ethnic':
      if (ETH_TOP.has(t)) return 'top';
      if (ETH_BOTTOM.has(t)) return 'bottom';
      if (ETH_OUTER.has(t)) return 'outer';
      return t === 'Dupatta' ? 'extras' : 'one';
    case 'lounge':
      if (['Pyjama', 'Lounge pants', 'Shorts (lounge)'].includes(t)) return 'bottom';
      return t === 'Robe' ? 'outer' : 'one';
    case 'active':
      if (['Tights', 'Track pants', 'Sports shorts'].includes(t)) return 'bottom';
      if (t === 'Track jacket') return 'outer';
      return t === 'Swimwear' ? 'one' : 'top';
    default: return 'extras';
  }
}

// Items that can go in a slot, best first. A layer can also be any top (an open shirt over a tee).
function candidates(slot) {
  const own = i => slotOf(i) === slot;
  return state.items
    .filter(i => isActive(i) && visible(i) && !i.wholeSet && (own(i) || (slot === 'outer' && slotOf(i) === 'top')))
    .sort((a, b) => own(b) - own(a) || isReady(b) - isReady(a) || (b.createdAt || 0) - (a.createdAt || 0));
}

function emptyPick() {
  return { outer: null, top: null, one: null, bottom: null, shoes: null, bag: null, extras: [], inner: null };
}
function newOutfit(pick = emptyPick()) {
  return { id: uid(), name: '', createdAt: Date.now(), updatedAt: Date.now(), pick, tuck: false, occasions: [], wears: 0, wearLog: [], lastWorn: '', adjust: {} };
}

// Put an item in a slot and clear what cannot be worn with it (a dress replaces top + bottom).
function setSlot(pick, slot, id) {
  if (slot === 'extras') {
    const s = new Set(pick.extras);
    if (s.has(id)) s.delete(id); else if (id) s.add(id);
    pick.extras = [...s];
    return;
  }
  pick[slot] = id || null;
  if (id && slot === 'one') { pick.top = null; pick.bottom = null; }
  if (id && (slot === 'top' || slot === 'bottom')) pick.one = null;
  if (id && slot === 'outer' && pick.top === id) pick.top = null;
  if (id && slot === 'top' && pick.outer === id) pick.outer = null;
}
function pickFor(item) {
  const p = emptyPick();
  setSlot(p, slotOf(item), item.id);
  return p;
}
// Sets / co-ords: pieces are separate items that share item.set, so each can also be mixed with other clothes.
const setPieces = piecesOf;
function pickForItems(items) {
  const p = emptyPick();
  // dresses first, then top/bottom, so a set's own pieces win over each other in a sensible order
  const order = { one: 0, bottom: 1, top: 2, outer: 3, inner: 4, shoes: 5, bag: 6, extras: 7 };
  [...items].sort((a, b) => (order[slotOf(a)] ?? 9) - (order[slotOf(b)] ?? 9)).forEach(i => {
    const s = slotOf(i);
    if (s === 'extras' || !p[s]) setSlot(p, s, i.id);
  });
  return p;
}
function pickedIds(pick) {
  return [pick.outer, pick.top, pick.one, pick.bottom, pick.inner, pick.shoes, pick.bag, ...(pick.extras || [])].filter(Boolean);
}
const pickedItems = pick => pickedIds(pick).map(byId).filter(Boolean);
function slotItemIds(pick, slot) {
  return slot === 'extras' ? pick.extras || [] : (pick[slot] ? [pick[slot]] : []);
}

function autoName(pick) {
  const main = [pick.one, pick.outer, pick.top, pick.bottom].map(byId).filter(Boolean).map(displayName);
  if (!main.length) return 'Outfit';
  return main.slice(0, 2).join(' + ') + (main.length > 2 ? ` +${main.length - 2}` : '');
}
const outfitName = o => (o.name && o.name.trim()) || autoName(o.pick);
const outfitsWith = id => looks.outfits.filter(o => pickedIds(o.pick).includes(id));

async function saveOutfit(o) {
  o.updatedAt = Date.now();
  const k = looks.outfits.findIndex(x => x.id === o.id);
  if (k >= 0) looks.outfits[k] = o; else looks.outfits.unshift(o);
  await saveOutfits();
}
async function deleteOutfit(id) {
  const gone = looks.outfits.find(o => o.id === id);
  if (gone?.styled?.length) await deletePhotos(gone.styled.map(p => p.id));
  looks.outfits = looks.outfits.filter(o => o.id !== id);
  await saveOutfits();
}
function addOutfitWear(o, date = todayISO()) {
  o.wears = (o.wears || 0) + 1;
  o.wearLog = [...(o.wearLog || []), date].sort();
  o.lastWorn = o.wearLog[o.wearLog.length - 1];
}

// A random outfit from clothes that are ready to wear. `keep` = slots not to touch.
function shufflePick(pick, keep = new Set()) {
  const ready = slot => candidates(slot).filter(i => isReady(i) && slotOf(i) === slot);
  const any = list => (list.length ? list[Math.floor(Math.random() * list.length)].id : null);
  const p = structuredClone(pick);
  const ones = ready('one'), tops = ready('top'), bottoms = ready('bottom');
  const keepsSeparates = keep.has('top') || keep.has('bottom');
  const useOne = !keepsSeparates && (keep.has('one') || (ones.length && (!tops.length || !bottoms.length || Math.random() < 0.45)));
  if (useOne) {
    if (!keep.has('one')) setSlot(p, 'one', any(ones));
  } else {
    if (!keep.has('top')) setSlot(p, 'top', any(tops));
    if (!keep.has('bottom')) setSlot(p, 'bottom', any(bottoms));
  }
  if (!keep.has('outer')) p.outer = Math.random() < 0.3 ? any(ready('outer')) : null;
  if (!keep.has('shoes')) p.shoes = any(ready('shoes'));
  if (!keep.has('bag')) p.bag = Math.random() < 0.6 ? any(ready('bag')) : null;
  if (!keep.has('extras')) { const e = any(ready('extras')); p.extras = e && Math.random() < 0.6 ? [e] : []; }
  return p;
}

return { loadLooks, saveOutfits, saveMe, defaultMe, slotOf, candidates, emptyPick, newOutfit, setSlot, pickFor, pickForItems, pickedIds, slotItemIds, autoName, saveOutfit, deleteOutfit, addOutfitWear, shufflePick, looks, meReady, SLOTS, SLOT, setPieces, pickedItems, outfitName, outfitsWith };
})();

// ---- js/body.js ----
__m['js/body.js'] = (() => {
// Body points for try-on: shoulders, hips, knees and ankles (the joints), plus top of head and feet.
// Points are stored 0..1 relative to their photo; px versions are used for drawing.
// The same joint-based points are found on product photos (the model wearing the garment) and on you,
// so a garment can be moved from the model's body onto yours band by band.

const POINT_KEYS = ['top', 'shL', 'shR', 'hipL', 'hipR', 'ankL', 'ankR', 'feet'];
const POINT_LABEL = {
  top: 'Top of head', shL: 'Shoulder', shR: 'Shoulder', hipL: 'Hip (top of leg)', hipR: 'Hip (top of leg)',
  kneeL: 'Knee', kneeR: 'Knee', ankL: 'Ankle', ankR: 'Ankle', feet: 'Soles of feet',
};

const KNEE_AT = 0.45; // knee sits about this far from hip joint to ankle

// Rough guess for a person filling a photo, used before you drag the points into place.
function defaultPoints() {
  const p = (x, y) => ({ x, y });
  return {
    top: p(0.5, 0.04), feet: p(0.5, 0.97),
    shL: p(0.36, 0.235), shR: p(0.64, 0.235),
    hipL: p(0.43, 0.545), hipR: p(0.57, 0.545),
    ankL: p(0.44, 0.93), ankR: p(0.56, 0.93),
  };
}

// From on-device detection of a photo of you.
function pointsFromML(res) {
  const lm = res.lm;
  if (!lm) return null;
  const pt = k => ({ x: lm[k].x, y: lm[k].y });
  const pair = (a, b) => { const A = pt(a), B = pt(b); return A.x <= B.x ? [A, B] : [B, A]; };
  const [shL, shR] = pair(11, 12);
  const [hipL, hipR] = pair(23, 24);
  const [kneeL, kneeR] = pair(25, 26);
  const [ankL, ankR] = pair(27, 28);
  // head top and soles from the person outline
  let top = null, bottom = null;
  const { w, h, cats } = res;
  for (let y = 0; y < h && top === null; y++) for (let x = 0; x < w; x++) if (cats[y * w + x] !== 0) { top = y; break; }
  for (let y = h - 1; y >= 0 && bottom === null; y--) for (let x = 0; x < w; x++) if (cats[y * w + x] !== 0) { bottom = y; break; }
  const footY = Math.max(...[29, 30, 31, 32].map(k => lm[k]?.y || 0));
  const cx = (shL.x + shR.x) / 2;
  const topY = top !== null ? top / h : Math.max(0, lm[0].y - 1.1 * ((shL.y + shR.y) / 2 - lm[0].y));
  const feetY = bottom !== null ? Math.max(bottom / h, footY) : footY;
  return { top: { x: cx, y: topY }, feet: { x: cx, y: Math.min(1, feetY) }, shL, shR, hipL, hipR, kneeL, kneeR, ankL, ankR };
}

// Model's body points on a product photo, cropped to the cut-out. crop = {x, y, w, h} as 0..1 of the photo.
function garmentPointsFromML(lm, crop) {
  if (!lm) return null;
  const to = k => ({ x: (lm[k].x - crop.x) / crop.w, y: (lm[k].y - crop.y) / crop.h });
  const pair = (a, b) => { const A = to(a), B = to(b); return A.x <= B.x ? [A, B] : [B, A]; };
  const out = {};
  [out.shL, out.shR] = pair(11, 12);
  [out.hipL, out.hipR] = pair(23, 24);
  [out.kneeL, out.kneeR] = pair(25, 26);
  [out.ankL, out.ankR] = pair(27, 28);
  return out;
}

const toPx = (pts, W, H) => Object.fromEntries(Object.entries(pts).map(([k, p]) => [k, { x: p.x * W, y: p.y * H }]));

// Horizontal bands: [{ key, y, cx, hw }] at shoulders, hips, knees, ankles. Missing knees are filled in.
function levels(px) {
  const lv = (key, a, b) => ({ key, y: (a.y + b.y) / 2, cx: (a.x + b.x) / 2, hw: Math.max(1, Math.abs(b.x - a.x) / 2) });
  const out = [];
  if (px.shL && px.shR) out.push(lv('sh', px.shL, px.shR));
  if (px.hipL && px.hipR) out.push(lv('hip', px.hipL, px.hipR));
  let knee = px.kneeL && px.kneeR ? lv('knee', px.kneeL, px.kneeR) : null;
  const ank = px.ankL && px.ankR ? lv('ank', px.ankL, px.ankR) : null;
  const hip = out.find(l => l.key === 'hip');
  if (!knee && hip && ank) knee = { key: 'knee', y: hip.y + KNEE_AT * (ank.y - hip.y), cx: hip.cx + KNEE_AT * (ank.cx - hip.cx), hw: hip.hw + KNEE_AT * (ank.hw - hip.hw) };
  if (knee) out.push(knee);
  if (ank) out.push(ank);
  // keep them in order from top to bottom
  const clean = [];
  for (const l of out) if (!clean.length || l.y > clean[clean.length - 1].y + 2) clean.push(l);
  return clean;
}

// Useful body lines (px) derived from the joints.
function bodyLines(px, me) {
  const L = levels(px);
  const get = k => L.find(l => l.key === k);
  const sh = get('sh'), hip = get('hip');
  const top = px.top?.y ?? sh.y - (hip.y - sh.y) * 0.6;
  const feet = px.feet?.y ?? (get('ank')?.y || hip.y * 1.8);
  const H = feet - top;
  const pxcm = me?.heightCm ? H / me.heightCm : H / 160;
  const waistY = sh.y + 0.58 * (hip.y - sh.y);
  const cx = sh.cx + 0.58 * (hip.cx - sh.cx);
  // visible half-widths (front view) from measurements if known, else typical proportions
  const halfFromCirc = (c, k) => (c / k) * pxcm / 2;
  const waistHW = me?.waist ? halfFromCirc(me.waist, 2.8) : hip.hw * 1.32;
  const hipHW = me?.hip ? halfFromCirc(me.hip, 2.85) : hip.hw * 1.85;
  return {
    L, top, feet, H, pxcm,
    shoulder: { y: sh.y, cx: sh.cx, hw: sh.hw / 0.83 },
    bust: { y: sh.y + 0.33 * (hip.y - sh.y), cx: sh.cx },
    waist: { y: waistY, cx, hw: waistHW },
    hip: { y: hip.y - 0.05 * (hip.y - sh.y), cx: hip.cx, hw: hipHW },
    knee: get('knee'), ank: get('ank'),
    eyes: { y: top + 0.066 * H, cx: px.top?.x ?? sh.cx },
    neck: { y: sh.y - 0.035 * H, cx: sh.cx },
  };
}

// ---------- the dummy: a simple mannequin drawn from your height and measurements ----------
function dummy(me) {
  const W = 600, Hc = 1200, top = 40, Hb = 1125, cx = W / 2;
  const hcm = me.heightCm || 160;
  const pxcm = Hb / hcm;
  const B = me.bust || 86, Wa = me.waist || 70, Hp = me.hip || 94;
  const S = 0.225 * hcm;                       // shoulder width, cm
  const cm = v => v * pxcm;
  const Y = f => top + f * Hb;
  const bustHW = cm(B / 2.75 / 2), waistHW = cm(Wa / 2.8 / 2), hipHW = cm(Hp / 2.85 / 2);
  const shJ = cm(S / 2 * 0.83), hipJ = hipHW * 0.52;
  const pts = {
    top: { x: cx, y: top }, feet: { x: cx, y: top + Hb },
    shL: { x: cx - shJ, y: Y(0.19) }, shR: { x: cx + shJ, y: Y(0.19) },
    hipL: { x: cx - hipJ, y: Y(0.52) }, hipR: { x: cx + hipJ, y: Y(0.52) },
    kneeL: { x: cx - hipJ * 0.92, y: Y(0.715) }, kneeR: { x: cx + hipJ * 0.92, y: Y(0.715) },
    ankL: { x: cx - hipJ * 0.8, y: Y(0.955) }, ankR: { x: cx + hipJ * 0.8, y: Y(0.955) },
  };
  function draw(ctx) {
    const dark = matchMedia('(prefers-color-scheme: dark)').matches;
    const fill = dark ? '#6d6259' : '#ddd4c9', edge = dark ? '#8a7e73' : '#b9ab9b';
    ctx.save();
    ctx.fillStyle = fill; ctx.strokeStyle = edge; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    // arms (behind the body)
    const arm = side => {
      const s = side;
      ctx.beginPath();
      ctx.moveTo(cx + s * cm(S / 2 - 2.5), Y(0.2));
      ctx.lineTo(cx + s * (waistHW + cm(7.5)), Y(0.39));
      ctx.lineTo(cx + s * (hipHW + cm(5.5)), Y(0.53));
      ctx.lineWidth = cm(7.5); ctx.strokeStyle = edge; ctx.stroke();
      ctx.lineWidth = cm(7.5) - 3; ctx.strokeStyle = fill; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + s * (hipHW + cm(5.8)), Y(0.565), cm(3.6), cm(5.2), 0, 0, Math.PI * 2);
      ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = edge; ctx.stroke();
    };
    arm(-1); arm(1);
    ctx.lineWidth = 2; ctx.strokeStyle = edge;
    // legs
    const leg = s => {
      const outer = [[0.50, hipHW], [0.60, hipHW * 0.93], [0.715, hipJ * 0.92 + cm(5.6)], [0.80, hipJ * 0.88 + cm(6)], [0.955, hipJ * 0.8 + cm(3.4)]];
      const inner = [[0.955, hipJ * 0.8 - cm(3.2)], [0.80, hipJ * 0.88 - cm(5)], [0.715, hipJ * 0.92 - cm(4.6)], [0.60, cm(1.2)], [0.535, cm(0.3)]];
      const ptsL = [...outer, ...inner].map(([f, x]) => [cx + s * x, Y(f)]);
      smoothShape(ctx, ptsL);
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + s * (hipJ * 0.8 + cm(1.5)), Y(0.985), cm(5.5), cm(2.6), 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    };
    leg(-1); leg(1);
    // torso
    const side = [[0.165, cm(5.5)], [0.185, cm(S / 2 - 1)], [0.215, cm(S / 2)], [0.245, bustHW * 0.97], [0.28, bustHW], [0.315, (bustHW + waistHW) / 2],
      [0.385, waistHW], [0.45, (waistHW + hipHW) / 2 + cm(1)], [0.50, hipHW], [0.535, hipHW * 0.96]];
    const right = side.map(([f, x]) => [cx + x, Y(f)]);
    const left = side.slice().reverse().map(([f, x]) => [cx - x, Y(f)]);
    smoothShape(ctx, [...right, [cx, Y(0.545)], ...left]);
    ctx.fill(); ctx.stroke();
    // neck and head
    ctx.beginPath(); ctx.rect(cx - cm(5), Y(0.11), cm(10), Y(0.175) - Y(0.11)); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx, top + 0.064 * Hb, cm(7.6), 0.064 * Hb, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  return { W, H: Hc, px: pts, draw };
}

function smoothShape(ctx, pts) {
  ctx.beginPath();
  const n = pts.length;
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let m = mid(pts[n - 1], pts[0]);
  ctx.moveTo(m[0], m[1]);
  for (let i = 0; i < n; i++) {
    const p = pts[i], q = pts[(i + 1) % n];
    m = mid(p, q);
    ctx.quadraticCurveTo(p[0], p[1], m[0], m[1]);
  }
  ctx.closePath();
}

return { defaultPoints, pointsFromML, garmentPointsFromML, levels, bodyLines, dummy, POINT_KEYS, POINT_LABEL, toPx };
})();

// ---- js/tryon.js ----
__m['js/tryon.js'] = (() => {
// Draws an outfit on you (your photo or the dummy). Each cut-out garment is moved from the model's body
// onto yours band by band (shoulders, hips, knees, ankles), then its hem is put where the garment's real
// length in cm says it should end on you.
const { fullUrl, displayName } = __m['js/store.js'];
const { slotOf } = __m['js/looks.js'];
const { toPx, levels, bodyLines, dummy } = __m['js/body.js'];

const imgCache = new Map();
function loadImage(id) {
  if (!imgCache.has(id)) {
    imgCache.set(id, fullUrl(id).then(u => {
      if (!u) throw new Error('missing photo');
      const im = new Image();
      im.src = u;
      return im.decode().then(() => im);
    }).catch(e => { imgCache.delete(id); throw e; }));
  }
  return imgCache.get(id);
}
const forgetImage = id => imgCache.delete(id);
const forgetAllImages = () => imgCache.clear();

const ORDER = ['shoes', 'inner', 'bottom', 'top', 'one', 'outer', 'bag', 'extras'];
const TUCKED = ['shoes', 'inner', 'top', 'bottom', 'one', 'outer', 'bag', 'extras'];
const MAX_H = 1400;

// The body to dress: your photo (with its points) or the dummy.
async function prepareBase(me) {
  if (me.mode === 'photo' && me.photoId && me.points) {
    const img = await loadImage(me.photoId);
    const s = Math.min(1, MAX_H / img.naturalHeight);
    const W = Math.round(img.naturalWidth * s), H = Math.round(img.naturalHeight * s);
    return { W, H, px: toPx(me.points, W, H), draw: ctx => ctx.drawImage(img, 0, 0, W, H), photo: true };
  }
  const d = dummy(me);
  return { W: d.W, H: d.H, px: d.px, draw: d.draw, photo: false };
}

// Turn each picked item into a positioned layer. Returns { layers, missing, notes }.
async function buildLayers(base, me, items, tuck, cache = new Map()) {
  const lines = bodyLines(base.px, me);
  const order = tuck ? TUCKED : ORDER;
  const sorted = items.slice().sort((a, b) => order.indexOf(slotOf(a)) - order.indexOf(slotOf(b)));
  const layers = [], missing = [], notes = [];
  for (const item of sorted) {
    if (!item.fit?.cutoutId) { missing.push(item); continue; }
    let img;
    try { img = await loadImage(item.fit.cutoutId); } catch { missing.push(item); continue; }
    const key = item.id + ":" + item.fit.cutoutId + ":" + (item.fit.at || 0);
    const layer = cache.get(key) || place(item, img, lines, me);
    if (layer) cache.set(key, layer);
    if (!layer) { missing.push(item); continue; }
    layers.push(layer);
    notes.push(...layer.notes);
  }
  return { layers, missing, notes, lines };
}

function place(item, img, lines, me) {
  const fit = item.fit;
  const slot = slotOf(item);
  const sw = img.naturalWidth, sh = img.naturalHeight;
  if (fit.kind === 'feet' || fit.kind === 'free' || slot === 'shoes' || slot === 'bag' || slot === 'extras') {
    if (fit.kind !== 'body') return placeFree(item, img, lines, slot);
  }
  let S, T;
  if (fit.kind === 'body' && fit.body) {
    const src = levels(toPx(fit.body, sw, sh));
    const keys = new Set(src.map(l => l.key));
    T = lines.L.filter(l => keys.has(l.key));
    const tk = new Set(T.map(l => l.key));
    S = src.filter(l => tk.has(l.key));
  } else if (fit.anchors) {
    const { a, b, line } = fit.anchors;
    const A = { x: a.x * sw, y: a.y * sh }, B = { x: b.x * sw, y: b.y * sh };
    const tgt = anchorTarget(line, lines, item);
    const s = (tgt.hw * 2) / Math.max(4, Math.hypot(B.x - A.x, B.y - A.y));
    const mid = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
    T = lines.L;
    S = T.map(l => ({ key: l.key, y: mid.y + (l.y - tgt.y) / s, cx: mid.x + (l.cx - tgt.cx) / s, hw: l.hw / s }));
  } else return null;
  if (!S.length || S.length !== T.length) return null;

  let mapY = makeMapY(S, T);
  const notes = [];
  // Length from measurements: put the hem where it really ends on you.
  const len = lengthCm(item);
  const anchorY = slot === 'bottom' ? waistbandY(item, lines) : lines.shoulder.y - 3 * lines.pxcm;
  const hem0 = mapY(sh);
  let lengthUsed = false;
  if (len && !fit.rigid && hem0 > anchorY + 10) { // your own transparent pictures (fit.rigid) are never stretched
    const k = (len * lines.pxcm) / (hem0 - anchorY);
    if (k > 0.72 && k < 1.4) {
      const f0 = mapY;
      mapY = y => anchorY + (f0(y) - anchorY) * k;
      lengthUsed = true;
    }
  }
  const hem = mapY(sh);
  const where = hemWords(slot, hem, lines);
  if (where) notes.push({ id: item.id, text: `${displayName(item)}: ${lengthUsed ? `${len} cm long, ends` : 'ends about'} ${where}` });
  notes.push(...fitNotes(item, me));

  // Width follows the body's width, but never far from the height scale: a model photographed at an angle has
  // shoulders close together, which would otherwise stretch the garment sideways.
  const n = S.length - 1;
  const ky = n > 0 && S[n].y - S[0].y > 4 ? (T[n].y - T[0].y) / (S[n].y - S[0].y) : T[0].hw / S[0].hw;
  const k0 = Math.min(ky * 1.35, Math.max(ky * 0.75, T[0].hw / S[0].hw));
  const strips = [];
  const step = Math.max(1, Math.round(sh / 450));
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let y = 0; y < sh; y += step) {
    const y1 = Math.min(sh, y + step), ym = (y + y1) / 2;
    const t0 = mapY(y), t1 = mapY(y1), tm = mapY(ym);
    const sCx = lerpLv(S, ym, 'cx'), sHw = lerpLv(S, ym, 'hw');
    const tCx = lerpLv(T, tm, 'cx'), tHw = lerpLv(T, tm, 'hw');
    const kx = Math.min(k0 * 1.45, ky * 1.6, Math.max(k0 * 0.7, ky * 0.6, tHw / sHw));
    const dx = tCx - sCx * kx;
    const r = [0, y, sw, y1 - y, dx, t0, sw * kx, t1 - t0 + 0.75];
    strips.push(r);
    minX = Math.min(minX, dx); maxX = Math.max(maxX, dx + sw * kx);
    minY = Math.min(minY, t0); maxY = Math.max(maxY, t0 + r[7]);
  }
  const w = Math.ceil(maxX - minX), h = Math.ceil(maxY - minY);
  if (!(w > 2 && h > 2) || w > 6000 || h > 6000) return null;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  for (const [sx, sy, sW, sH, dx, dy, dW, dH] of strips) ctx.drawImage(img, sx, sy, sW, sH, dx - minX, dy - minY, dW, dH);
  return { id: item.id, item, canvas: c, x: minX, y: minY, w, h, notes };
}

function makeMapY(S, T) {
  const n = S.length;
  if (n === 1) { const k = T[0].hw / S[0].hw; return y => T[0].y + (y - S[0].y) * k; }
  return y => {
    let i = 0;
    while (i < n - 2 && y > S[i + 1].y) i++;
    const a = S[i], b = S[i + 1], A = T[i], B = T[i + 1];
    return A.y + (y - a.y) * (B.y - A.y) / (b.y - a.y);
  };
}
function lerpLv(L, y, key) {
  if (L.length === 1 || y <= L[0].y) return L[0][key];
  const last = L[L.length - 1];
  if (y >= last.y) return last[key];
  let i = 0;
  while (y > L[i + 1].y) i++;
  const t = (y - L[i].y) / (L[i + 1].y - L[i].y);
  return L[i][key] + t * (L[i + 1][key] - L[i][key]);
}

function anchorTarget(line, lines, item) {
  if (line === 'waist') return { y: waistbandY(item, lines), cx: lines.waist.cx, hw: lines.waist.hw };
  if (line === 'hips') return lines.hip;
  if (line === 'bust') return { y: lines.bust.y - 0.12 * (lines.bust.y - lines.shoulder.y), cx: lines.shoulder.cx, hw: lines.shoulder.hw * 0.86 };
  return lines.shoulder;
}
function waistbandY(item, lines) {
  const drop = { High: 0, Mid: 0.3, Low: 0.6 }[item.attrs?.rise] ?? 0.15;
  return lines.waist.y + drop * (lines.hip.y - lines.waist.y);
}
function lengthCm(item) {
  const m = item.measurements || {};
  const v = slotOf(item) === 'bottom' ? m.outseam : m.length;
  return v > 0 ? v : null;
}

function hemWords(slot, y, B) {
  if (!B.knee || !B.ank) return '';
  const { waist, hip, knee, ank, feet, H } = B;
  if (slot === 'top' || slot === 'outer' || slot === 'inner') {
    if (y < waist.y + 0.02 * H) return 'at your waist (cropped)';
    if (y < hip.y + 0.02 * H) return 'at your hips';
    if (y < hip.y + 0.35 * (knee.y - hip.y)) return 'at the top of your thighs';
    if (y < knee.y - 0.03 * H) return 'at mid-thigh';
    return 'near your knees';
  }
  if (y < hip.y + 0.3 * (knee.y - hip.y)) return 'very high on the thigh';
  if (y < hip.y + 0.65 * (knee.y - hip.y)) return 'at mid-thigh';
  if (y < knee.y - 0.025 * H) return 'above the knee';
  if (y < knee.y + 0.03 * H) return 'at the knee';
  if (y < knee.y + 0.55 * (ank.y - knee.y)) return 'below the knee (midi)';
  if (y < ank.y - 0.015 * H) return 'at mid-calf';
  if (y < feet - 0.01 * H) return 'at the ankle';
  return 'at the floor';
}

// Compare garment measurements with yours (both are circumferences in cm).
function fitNotes(item, me) {
  const m = item.measurements || {};
  const out = [];
  const pairs = [['chest', 'bust', 'Bust'], ['waist', 'waist', 'Waist'], ['hip', 'hip', 'Hip']];
  for (const [gk, bk, label] of pairs) {
    const g = m[gk], b = me?.[bk];
    if (!(g > 0 && b > 0)) continue;
    if (slotOf(item) === 'bottom' && gk === 'chest') continue;
    const ease = g - b;
const word = ease < -8 ? 'much smaller than you: only if the fabric is very stretchy'
  : ease < -2 ? 'smaller than you: fits only if stretchy'
    : ease < 4 ? 'close fit' : ease < 12 ? 'regular fit' : 'loose';
    out.push({ id: item.id, text: `${displayName(item)}: ${label.toLowerCase()} ${g} cm vs your ${b} cm (${word})`, warn: ease < -2 });
  }
  return out;
}

// Accessories, bags and shoes without body points: placed at a sensible spot at a typical size.
const FREE = {
  Sunglasses: { at: 'eyes', w: 14 }, Earrings: { at: 'eyes', w: 16, dy: 7 }, Necklace: { at: 'neck', w: 15 },
  'Jewellery set': { at: 'neck', w: 18 }, Belt: { at: 'waist', w: 0 }, Watch: { at: 'wrist', w: 5 },
  Bracelet: { at: 'wrist', w: 6 }, Bangles: { at: 'wrist', w: 7 }, 'Cap / Hat': { at: 'head', w: 24 },
  'Hair accessory': { at: 'head', w: 8 }, 'Scarf / Stole': { at: 'neck', w: 38 }, Dupatta: { at: 'neck', w: 48 },
  Tie: { at: 'neck', w: 9 }, 'Waist adjuster': { at: 'waist', w: 4 }, Ring: { at: 'wrist', w: 2.5 },
};
function placeFree(item, img, B, slot) {
  const sw = img.naturalWidth, sh = img.naturalHeight, P = B.pxcm, H = B.H;
  let w, x, y; // centre-based
  if (slot === 'shoes') {
    w = 2 * (B.ank?.hw || 6 * P) + 16 * P;
    const h = w * sh / sw;
    x = B.ank?.cx ?? B.shoulder.cx;
    y = B.feet - h / 2 + 0.004 * H;
  } else if (slot === 'bag') {
    w = 26 * P;
    const h = w * sh / sw;
    x = B.hip.cx + B.hip.hw + w * 0.32;
    y = B.hip.y + h * 0.1;
  } else {
    const d = FREE[item.type] || { at: 'side', w: 12 };
    w = (d.w || (B.waist.hw * 2.15 / P)) * P;
    const h = w * sh / sw;
    const at = {
      eyes: [B.eyes.cx, B.eyes.y + (d.dy || 0) * P], head: [B.eyes.cx, B.top + h * 0.35], neck: [B.neck.cx, B.neck.y + h / 2],
      waist: [B.waist.cx, B.waist.y], wrist: [B.hip.cx + B.hip.hw + 4 * P, B.hip.y + 0.03 * H],
      side: [B.shoulder.cx + B.shoulder.hw + w * 0.8, B.bust.y],
    }[d.at];
    [x, y] = at;
  }
  const h = w * sh / sw;
  const c = document.createElement('canvas');
  c.width = Math.max(2, Math.round(w)); c.height = Math.max(2, Math.round(h));
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return { id: item.id, item, canvas: c, x: x - w / 2, y: y - h / 2, w: c.width, h: c.height, notes: [] };
}

// Draw everything. adjust = { [itemId]: { dx, dy, s } } in units of body height. Returns hit boxes.
function composite(ctx, base, layers, adjust = {}, H = 1, selected = null) {
  ctx.clearRect(0, 0, base.W, base.H);
  base.draw(ctx);
  const boxes = [];
  for (const L of layers) {
    const a = adjust[L.id] || { dx: 0, dy: 0, s: 1 };
    const cx = L.x + L.w / 2 + a.dx * H, cy = L.y + L.h / 2 + a.dy * H, s = a.s || 1;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);
    ctx.drawImage(L.canvas, -L.w / 2, -L.h / 2);
    if (selected === L.id) {
      ctx.setLineDash([10 / s, 7 / s]);
      ctx.lineWidth = 3 / s;
      ctx.strokeStyle = '#7b3f61';
      ctx.strokeRect(-L.w / 2, -L.h / 2, L.w, L.h);
    }
    ctx.restore();
    boxes.push({ id: L.id, cx, cy, s, L });
  }
  return boxes;
}

// Which layer is under a point? The top-most one drawn there; failing that (a tap inside a bag's strap loop),
// the smallest piece whose outline box contains the point.
function hitTest(boxes, x, y) {
  let inside = null;
  for (let i = boxes.length - 1; i >= 0; i--) {
    const { cx, cy, s, L } = boxes[i];
    const lx = (x - cx) / s + L.w / 2, ly = (y - cy) / s + L.h / 2;
    if (lx < 0 || ly < 0 || lx >= L.w || ly >= L.h) continue;
    if (!inside || L.w * L.h * s * s < inside.L.w * inside.L.h * inside.s * inside.s) inside = boxes[i];
    try {
      const a = L.canvas.getContext('2d').getImageData(Math.floor(lx), Math.floor(ly), 1, 1).data[3];
      if (a > 20) return boxes[i];
    } catch { return boxes[i]; }
  }
  return inside;
}

return { loadImage, prepareBase, buildLayers, composite, hitTest, forgetImage, forgetAllImages };
})();

// ---- js/style.js ----
__m['js/style.js'] = (() => {
// "Style with ChatGPT": gets the pictures and the message ready for one outfit. Nothing is sent from here;
// the outfit screen hands them to the phone's share menu, and only when the user taps Send.
const { displayName, photoBlob } = __m['js/store.js'];
const { looks, SLOTS, SLOT, slotOf, pickedItems } = __m['js/looks.js'];
const { loadImage } = __m['js/tryon.js'];
const db = __m['js/db.js'];

// Innerwear is never part of it.
const styleItems = pick => {
  const order = SLOTS.map(s => s.key);
  return pickedItems(pick).filter(i => i.group !== 'lingerie' && i.private !== true)
    .map(i => ({ item: i, slot: pick.outer === i.id ? 'outer' : slotOf(i) }))
    .sort((a, b) => order.indexOf(a.slot) - order.indexOf(b.slot));
};
const pickKey = pick => pickedItems(pick).map(i => i.id).sort().join(',');

// The original front photo, never our own cut-out: rough cut-outs give rough results.
// The exception is a transparent picture the user made (rigid), which is the best one there is.
async function bestPhoto(item) {
  // Kids' sizes are photographed on children, so those photos are never sent; the description goes instead.
  const kids = /\bkids?\b|\bgirls?\b|\bboys?\b|\d\s*-\s*\d+\s*y/i.test(item.size || '');
  const ids = item.fit?.rigid ? item.photoIds : kids ? [] : [item.fit?.srcId, ...item.photoIds];
  for (const id of ids.filter(Boolean)) {
    try { const img = await loadImage(id); return { key: `${img.naturalWidth}x${img.naturalHeight}:${(await photoBlob(id)).size}`, img }; } catch { /* try the next one */ }
  }
  return null;
}

// One picture with every piece side by side, numbered to match the message.
async function clothesSheet(list) {
  const imgs = await Promise.all(list.map(e => bestPhoto(e.item)));
  const cells = [];
  list.forEach((e, k) => {
    if (!imgs[k]) return;
    const label = `${k + 1}. ${SLOT[e.slot].label.toUpperCase()}`;
    const same = cells.find(c => c.key === imgs[k].key);   // a set's top and bottom often have copies of one photo
    if (same) same.label += '  +  ' + label; else cells.push({ ...imgs[k], label });
  });
  const missing = list.filter((e, k) => !imgs[k]).map(e => e.item);
  if (!cells.length) return { blob: null, missing };
  const cols = cells.length === 1 ? 1 : cells.length <= 4 ? 2 : 3;
  const cw = cols === 3 ? 600 : 760, ch = Math.round(cw * 1.3), bar = 64, gap = 16;
  const rows = Math.ceil(cells.length / cols);
  const c = document.createElement('canvas');
  c.width = cols * cw + (cols + 1) * gap;
  c.height = rows * (ch + bar) + (rows + 1) * gap;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, c.width, c.height);
  cells.forEach((cell, k) => {
    const x = gap + (k % cols) * (cw + gap), y = gap + Math.floor(k / cols) * (ch + bar + gap);
    const s = Math.min(cw / cell.img.naturalWidth, ch / cell.img.naturalHeight);
    const w = cell.img.naturalWidth * s, hh = cell.img.naturalHeight * s;
    ctx.fillStyle = '#222222'; ctx.fillRect(x, y, cw, bar);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 32px system-ui, sans-serif'; ctx.textBaseline = 'middle';
    ctx.fillText(cell.label, x + 20, y + bar / 2, cw - 40);
    ctx.drawImage(cell.img, x + (cw - w) / 2, y + bar + (ch - hh) / 2, w, hh);
  });
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.9));
  return { blob, missing };
}

const DETAILS = ['neck', 'sleeve', 'topLength', 'dressLength', 'ethnicLength', 'bottomLength', 'bottomStyle', 'fit', 'silhouette', 'pattern', 'fabric'];
function describe(i) {
  const a = i.attrs || {};
  const words = DETAILS.map(k => [k, a[k]]).filter(([, v]) => v && v.length)
    .map(([k, v]) => { const t = [].concat(v).join(', ').toLowerCase(); return k === 'neck' ? `${t} neck` : k === 'sleeve' ? (t === 'sleeveless' ? t : `${t} sleeves`) : k === 'fit' ? `${t} fit` : t === 'full' ? 'full length' : t; });
  const m = i.measurements || {};
  const len = m.length || m.outseam || m.bottomLength;
  if (len) words.push(`about ${Math.round(len)} cm long`);
  return displayName(i) + (words.length ? ` (${words.join('; ')})` : '');
}

// Main parts of an outfit that were not picked, and what can be worn there instead.
const FILL = {
  top: ['a plain white top', 'a plain black top'],
  bottom: ['plain blue jeans', 'plain black trousers', 'a plain black skirt'],
  shoes: ['simple neutral shoes', 'white sneakers', 'simple heels'],
};
const AI_PICKS = 'ChatGPT decides';
const PART = { top: 'top', bottom: 'bottom', shoes: 'footwear' };
const missingParts = list => {
  const has = slot => list.some(e => e.slot === slot);
  return (has('one') ? ['shoes'] : ['top', 'bottom', 'shoes']).filter(s => !has(s));
};
const defaultFill = (list, part) => (list.some(e => e.item.group === 'ethnic') ? AI_PICKS : FILL[part][0]);

const NOUN = { outer: 'layer', top: 'top', one: 'one-piece', bottom: 'bottom', shoes: 'footwear', bag: 'bag', extras: 'accessory' };
const noun = e => (e.item.type || NOUN[e.slot]).toLowerCase();

// who: 'model' = a made-up person, 'me' = the user's own try-on photo, sent as the first picture.
// fill: { top|bottom|shoes: what to wear there } for the parts that were not picked.
function styleMessage(list, { who, tuck, missing = [], fill = {}, looks: count = 5 }) {
  const me = looks.me;
  const body = me ? [me.heightCm && `${me.heightCm} cm tall`, me.bust && `bust ${me.bust} cm`, me.waist && `waist ${me.waist} cm`, me.hip && `hips ${me.hip} cm`].filter(Boolean).join(', ') : '';
  const sheet = who === 'me' ? 'second picture' : 'attached picture';
  const n = slot => { const k = list.findIndex(e => e.slot === slot); return k < 0 ? null : `the ${noun(list[k])} (${k + 1})`; };
  const pair = [];
  const main = n('one') || [n('top') && n('top') + (n('bottom') ? (tuck ? ' tucked into ' : ' worn untucked over ') + n('bottom') : ''), !n('top') && n('bottom')].filter(Boolean)[0];
  if (main) pair.push(main);
  if (n('outer')) pair.push(n('outer') + (main ? ' on top of that, open if it opens at the front' : ''));
  if (n('shoes')) pair.push(n('shoes') + ' on her feet');
  if (n('bag')) pair.push(n('bag') + ' carried');
  list.forEach((e, k) => { if (e.slot === 'extras') pair.push(`the ${noun(e)} (${k + 1})` + (e.item.type === 'Dupatta' ? ' draped over one shoulder' : '')); });
  const gaps = missingParts(list);
  const many = count > 1, rest = `2–${count}`;
  const gapLine = s => {
    const pick = !fill[s] || fill[s] === AI_PICKS ? null : fill[s];
    if (many && s === 'shoes') return `No footwear is chosen: in look 1 use ${pick || 'simple shoes that go well with these pieces'}; in looks ${rest} pick footwear that suits each style.`;
    return pick ? `No ${PART[s]} is chosen: use ${pick}.` : `No ${PART[s]} is chosen: pick one that goes well with these pieces, plain and simple so they stand out.`;
  };
  const lines = [
    who === 'me'
      ? (many ? `Make ${count} realistic full-body photos of the person in the first picture wearing the outfit below, each one styled differently. Keep her face, hair colour, skin tone and body shape the same.`
        : 'Make one realistic full-body photo of the person in the first picture wearing the outfit below. Keep her face, hair, skin tone and body shape the same.')
      : (many ? `Make ${count} realistic full-body photos of the same adult woman wearing the outfit below, each one styled differently. Invent her: she should not look like any real person, or like the shop models in the picture.`
        : 'Make one realistic full-body photo of an adult woman wearing the outfit below. Invent her: she should not look like any real person, or like the shop models in the picture.'),
    body ? `Her body: ${body}.` : null,
    '',
    missing.length === list.length ? 'THE CLOTHES (no photos, go by the descriptions):' : `WHAT TO TAKE from each numbered photo in the ${sheet}:`,
    ...list.map((e, k) => (missing.includes(e.item)
      ? `${k + 1}. ${describe(e.item)}. There is no photo of this one, so go by this description.`
      : `${k + 1}. Only the ${noun(e)}: ${describe(e.item)}. Ignore everything else in that photo.`)),
    '',
    `HOW TO PAIR THEM: ${pair.join('; ')}.`,
    ...gaps.map(gapLine),
    '',
    ...(many ? [
      'In every photo, copy each chosen piece exactly: same colour, print, neckline, sleeves and length. Never change, swap or hide the chosen pieces, and keep all of them in every look.',
      '',
      `THE ${count} LOOKS:`,
      '1. Just as chosen: only these pieces, with no extra accessories or jewellery.',
      `${rest}. Styled like trending Pinterest outfit ideas, each one different (for example everyday, brunch, evening, party, festive): a new hairstyle and accessories that suit this outfit, such as earrings, a pendant or layered necklace, a bracelet or watch, a belt, a bag, sunglasses, heels or other on-trend footwear, and a light jacket or shrug where it suits, worn open so the outfit still shows.`,
      '',
      'Each photo: standing, head to feet in frame, soft daylight, portrait shape, no text. Plain light background for look 1; a simple, softly blurred background that suits the style for the others.',
      `Make them as ${count} separate photos, not a collage. If you can only make one at a time, start with look 1 and make the next one each time I say "next".`,
    ] : [
      'Copy each chosen piece exactly: same colour, print, neckline, sleeves and length. Do not swap pieces between photos, and do not add other clothes, bags or jewellery.',
      'Standing, facing the camera, head to feet in frame, plain light background, soft daylight, portrait shape. Just the one photo: no text, no collage.',
    ]),
  ];
  return lines.filter(l => l !== null).join('\n');
}

// The outfit that was sent to ChatGPT, kept so it's still here if the phone closes the app meanwhile.
const getDraft = () => db.get('kv', 'styleDraft');
const setDraft = (o, isNew) => db.put('kv', { o, isNew, at: Date.now() }, 'styleDraft');
const clearDraft = () => db.del('kv', 'styleDraft');

async function styleFiles(list, who) {
  const { blob, missing } = await clothesSheet(list);
  const files = [];
  const mine = who === 'me' && looks.me?.photoId ? await photoBlob(looks.me.photoId) : null;
  if (mine) files.push(new File([mine], '1-me.jpg', { type: mine.type }));
  if (blob) files.push(new File([blob], (mine ? '2-' : '') + 'clothes.jpg', { type: 'image/jpeg' }));
  return { files, missing };
}

return { clothesSheet, styleMessage, styleFiles, styleItems, pickKey, FILL, AI_PICKS, missingParts, defaultFill, getDraft, setDraft, clearDraft };
})();

// ---- js/backup.js ----
__m['js/backup.js'] = (() => {
// Backup to a single .zip (details + photos) and restore from it.
const db = __m['js/db.js'];
const { state, load, saveSettings, todayISO, resetPhotoCache, normalize, syncWholeSets } = __m['js/store.js'];
const { makeZip, readZip } = __m['js/zip.js'];
const { looks, loadLooks, saveOutfits, saveMe } = __m['js/looks.js'];
const { forgetAllImages } = __m['js/tryon.js'];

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
    outfits: looks.outfits,
    me: looks.me,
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

// How each piece is used on this phone. A merge never overwrites these.
const USAGE = new Set(['id', 'createdAt', 'wears', 'wearLog', 'lastWorn', 'washEvery', 'wash', 'flags', 'favorite', 'status', 'retired', 'photoIds', 'fit']);
// Kept from the phone when it has them, filled in from the file when it doesn't.
const PHONE_FIRST = new Set(['location', 'notes']);
const isEmpty = v => v == null || v === '' || (Array.isArray(v) && !v.length) || (typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length);

// An item already on this phone + the same item from a file: new details and photos, same history.
function mergeItem(cur, inc, { force = false } = {}) {
  const out = { ...cur };
  for (const [k, v] of Object.entries(inc)) {
    if (USAGE.has(k) || isEmpty(v)) continue;
    if (!force && PHONE_FIRST.has(k) && !isEmpty(cur[k])) continue;
    if (k === 'private' && typeof cur.private === 'boolean') continue;   // the phone's own choice wins
    if (k === 'source' || k === 'attrs' || k === 'measurements') {
      out[k] = { ...(cur[k] || {}), ...Object.fromEntries(Object.entries(v).filter(([, x]) => !isEmpty(x))) };
    } else out[k] = v;
  }
  out.photoIds = [...new Set([...(cur.photoIds || []), ...(inc.photoIds || [])])];
  // a cut-out made on the phone wins; one that came from an earlier import is refreshed by a newer one
  if (inc.fit && (!cur.fit || cur.fit.cutoutId === inc.fit.cutoutId)) out.fit = inc.fit;
  out.updatedAt = Date.now();
  return out;
}

// mode: 'replace' wipes this phone first; 'merge' adds new items and updates the ones already here (see mergeItem).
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
  const here = new Map(mode === 'replace' ? [] : state.items.map(i => [i.id, i]));

  // items first, so only photos that end up in use are stored
  let added = 0, updated = 0;
  const final = [];
  for (const inc of m.items) {
    const cur = here.get(inc.id);
    if (cur) { final.push(mergeItem(cur, inc)); updated++; } else { final.push(normalize(inc)); added++; }
  }
  // small fixes to items that may already be on the phone (e.g. a size filled in later); skipped if the item isn't here
  for (const p of m.patches || []) {
    const cur = here.get(p.id);
    if (!cur || final.some(i => i.id === p.id)) continue;
    final.push(mergeItem(cur, p.fields || {}, { force: true }));
    updated++;
  }
  const used = new Set(final.flatMap(i => [...i.photoIds, i.fit?.cutoutId].filter(Boolean)));
  (m.outfits || []).forEach(o => (o.styled || []).forEach(p => used.add(p.id)));   // pictures made with ChatGPT
  if (m.me?.photoId && !looks.me) used.add(m.me.photoId);                          // "me" comes along only if this phone has none

  const metas = (m.photos || []).filter(p => mode === 'replace' || used.has(p.id));
  let done = 0;
  for (const p of metas) {
    const full = await zip.read(`photos/${p.id}.jpg`);
    if (!full) continue;
    let thumb = await zip.read(`thumbs/${p.id}.jpg`);
    if (!thumb) thumb = full;
    await db.put('photos', { id: p.id, itemId: p.itemId, type: p.type || 'image/jpeg', data: full.buffer.slice(full.byteOffset, full.byteOffset + full.byteLength) });
    await db.put('thumbs', { id: p.id, itemId: p.itemId, type: p.thumbType || p.type || 'image/jpeg', data: thumb.buffer.slice(thumb.byteOffset, thumb.byteOffset + thumb.byteLength) });
    done++;
    if (done % 10 === 0) onProgress(`Restoring photos… ${done}/${metas.length}`);
  }
  await db.putMany('items', final);

  const s = m.settings || {};
  const merged = { ...state.settings };
  if (mode === 'replace') Object.assign(merged, s, { lastBackupAt: state.settings.lastBackupAt, changesSinceBackup: 0 });
  merged.customTypes = { ...(state.settings.customTypes || {}) };
  for (const [g, list] of Object.entries(s.customTypes || {})) {
    merged.customTypes[g] = [...new Set([...(merged.customTypes[g] || []), ...list])];
  }
  state.settings = merged;
  await saveSettings();

  // outfits: a backup updates outfits with the same id; an import from the sheet only adds ones not here yet
  const incoming = Array.isArray(m.outfits) ? m.outfits : [];
  let outfitsAdded = 0;
  if (mode === 'replace') looks.outfits = incoming;
  else {
    const byKey = new Map(looks.outfits.map(o => [o.id, o]));
    incoming.forEach(o => {
      if (byKey.has(o.id) && m.kind === 'update') return;
      if (!byKey.has(o.id)) outfitsAdded++;
      const both = [...(byKey.get(o.id)?.styled || []), ...(o.styled || [])];
      byKey.set(o.id, both.length ? { ...o, styled: [...new Map(both.map(p => [p.id, p])).values()].sort((a, b) => a.at - b.at) } : o);
    });
    looks.outfits = [...byKey.values()];
  }
  await saveOutfits();
  // "you, for try-on" only if this phone has none (or replacing)
  if (m.me && (mode === 'replace' || !looks.me)) await saveMe(m.me);
  else if (mode === 'replace' && !m.me && looks.me) { looks.me = null; await db.del('kv', 'me'); }

  resetPhotoCache();
  forgetAllImages();
  await load();
  await syncWholeSets(state.items); // a whole-set entry shows its pieces' wash state
  await loadLooks();
  return { items: m.items.length, added, updated, outfits: outfitsAdded, photos: done, exportedAt: m.exportedAt };
}

return { exportBackup, importBackup };
})();

// ---- js/ml.js ----
__m['js/ml.js'] = (() => {
// Optional on-device detection (Google MediaPipe, free): finds the clothes and the body points in a photo.
// The model files (about 30 MB) are downloaded once from the internet. Photos are processed on this phone
// and never uploaded.
const { state, saveSettings } = __m['js/store.js'];
const { confirmDialog } = __m['js/ui.js'];

const MP = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0';
const SEG_MODEL = 'https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_multiclass_256x256/float32/latest/selfie_multiclass_256x256.tflite';
const POSE_MODEL = 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/latest/pose_landmarker_lite.task';

// Segmentation classes.
const CAT = { background: 0, hair: 1, skin: 2, face: 3, clothes: 4, other: 5 };

let ready = null;

const mlAllowed = () => !!state.settings.mlOk;

// Ask once before downloading anything.
async function askML() {
  if (mlAllowed()) return true;
  const ok = await confirmDialog(
    'To find the clothes and body points by itself, the app downloads a free detection model from Google (about 30 MB, once). Your photos stay on this phone and are never uploaded. Without it you can do everything by hand.',
    { title: 'Use automatic detection?', ok: 'Download & use', cancel: 'Not now' });
  if (!ok) return false;
  state.settings.mlOk = true;
  await saveSettings();
  return true;
}

function loadML() {
  if (!ready) {
    ready = (async () => {
      const url = MP + '/vision_bundle.mjs';
      const mp = await import(url);
      const files = await mp.FilesetResolver.forVisionTasks(MP + '/wasm');
      const [seg, pose] = await Promise.all([
        mp.ImageSegmenter.createFromOptions(files, {
          baseOptions: { modelAssetPath: SEG_MODEL, delegate: 'CPU' },
          runningMode: 'IMAGE', outputCategoryMask: true, outputConfidenceMasks: false,
        }),
        mp.PoseLandmarker.createFromOptions(files, {
          baseOptions: { modelAssetPath: POSE_MODEL, delegate: 'CPU' },
          runningMode: 'IMAGE', numPoses: 1,
        }),
      ]);
      return { seg, pose };
    })().catch(e => { ready = null; throw e; });
  }
  return ready;
}

// -> { w, h, cats: Uint8Array (w*h class per pixel), lm: [{x, y, visibility}] in 0..1 of the image, or null }
async function analyse(img) {
  const { seg, pose } = await loadML();
  const r = seg.segment(img);
  const m = r.categoryMask;
  const out = { w: m.width, h: m.height, cats: m.getAsUint8Array().slice(), lm: null };
  m.close();
  if (r.close) r.close();
  const p = pose.detect(img);
  const lm = p.landmarks && p.landmarks[0];
  if (lm && lm[11] && lm[12] && (lm[11].visibility ?? 1) > 0.4 && (lm[12].visibility ?? 1) > 0.4) out.lm = lm.map(l => ({ x: l.x, y: l.y, v: l.visibility ?? 1 }));
  return out;
}

return { askML, loadML, analyse, CAT, mlAllowed };
})();

// ---- js/points.js ----
__m['js/points.js'] = (() => {
// Draggable dots over a picture, e.g. shoulders and hips. Points are { key: {x, y} } in 0..1 of the picture.
const { h } = __m['js/ui.js'];

function pointEditor({ src, points, labels = {}, pairs = [], onChange, min = 0, max = 1 }) {
  const img = h('img', { class: 'pe-img', alt: '', src, draggable: 'false' });
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'pe-lines');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('preserveAspectRatio', 'none');
  const wrap = h('div', { class: 'pe' }, img, svg);
  const setAr = () => { if (img.naturalWidth) wrap.style.setProperty('--ar', (img.naturalWidth / img.naturalHeight).toFixed(3)); };
  img.addEventListener('load', setAr);
  setAr();
  const dots = {};

  function drawLines() {
    svg.replaceChildren(...pairs.filter(([a, b]) => points[a] && points[b]).map(([a, b]) => {
      const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l.setAttribute('x1', points[a].x * 100); l.setAttribute('y1', points[a].y * 100);
      l.setAttribute('x2', points[b].x * 100); l.setAttribute('y2', points[b].y * 100);
      return l;
    }));
  }
  function placeDot(k) {
    const p = points[k], d = dots[k];
    const visible = p.x >= -0.02 && p.x <= 1.02 && p.y >= -0.02 && p.y <= 1.02;
    d.hidden = !visible;
    d.classList.toggle('left', p.x < 0.5);
    d.style.left = p.x * 100 + '%';
    d.style.top = p.y * 100 + '%';
  }
  for (const k of Object.keys(points)) {
    const d = h('button', { class: 'pe-dot', type: 'button', 'aria-label': labels[k] || k }, h('span', { class: 'pe-tag' }, labels[k] || k));
    dots[k] = d;
    wrap.append(d);
    placeDot(k);
    d.addEventListener('pointerdown', e => {
      e.preventDefault();
      try { d.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
      d.classList.add('drag');
      const move = ev => {
        const r = wrap.getBoundingClientRect();
        points[k] = {
          x: Math.min(max, Math.max(min, (ev.clientX - r.left) / r.width)),
          y: Math.min(max, Math.max(min, (ev.clientY - r.top) / r.height)),
        };
        placeDot(k);
        drawLines();
      };
      const up = () => {
        d.classList.remove('drag');
        d.removeEventListener('pointermove', move);
        d.removeEventListener('pointerup', up);
        d.removeEventListener('pointercancel', up);
        onChange && onChange(points);
      };
      d.addEventListener('pointermove', move);
      d.addEventListener('pointerup', up);
      d.addEventListener('pointercancel', up);
    });
  }
  drawLines();
  wrap.setPoints = p => { Object.assign(points, p); Object.keys(dots).forEach(placeDot); drawLines(); };
  return wrap;
}

return { pointEditor };
})();

// ---- js/views/closet.js ----
__m['js/views/closet.js'] = (() => {
// Closet: search, quick views, Myntra-style filters, sort, grid, and bulk actions.
const { state, results, VIEWS, viewItems, FACETS, facetCounts, activeFilterCount, SORTS, displayName, byId, saveSettings, piecesOf, shown, isPrivate } = __m['js/store.js'];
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
  const priv = ui.privateOpen;
  const total = state.items.filter(i => i.status !== 'retired' && shown(i)).length;

  const search = h('input', {
    class: 'search-input', type: 'search', value: ui.q, enterkeyhint: 'search', autocomplete: 'off',
    placeholder: ui.privateOpen ? 'Search private items' : 'Search: blue kurti, office, shelf 2…', 'aria-label': 'Search your wardrobe',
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
        priv ? h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Hide private items', onclick: () => navigate('#/more') }, icon('back', 22)) : null,
        h('h1', {}, priv ? 'Private' : 'My wardrobe'),
        h('span', { class: 'muted' }, total ? plural(total, 'item') : ''),
        h('span', { class: 'spacer' }),
        total ? selectBtn : null),
      total ? h('div', { class: 'search-row' }, h('label', { class: 'search' }, icon('search', 18), search)) : null,
      total ? h('div', { class: 'tools-row' }, filterBtn, sortBtn) : null),
    priv ? h('div', { class: 'banner private-note' }, icon('lock', 18), h('div', { class: 'banner-text' }, h('strong', {}, 'Only shown here'),
      h('span', {}, 'Innerwear and anything you mark private. They stay out of the closet, search, Care and outfits. Leave this screen to hide them again.'))) : banners(),
    total ? viewsRow : null,
    total ? groupsRow : null,
    pills,
    total ? summary : null,
    total ? grid : priv ? h('div', { class: 'empty' }, h('div', { class: 'empty-art' }, '🔒'), h('h2', {}, 'Nothing private yet'), h('p', {}, 'Innerwear is private by default. To hide anything else, open it and tap ⋯ → Make private.')) : emptyCloset(),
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
    if (i.wholeSet) meta.unshift(`Set of ${piecesOf(i.set).length}`);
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
        ui.privateOpen ? { label: 'Show in the closet again', value: 'public', icon: 'lock', hint: 'Not private any more' }
          : { label: 'Make private', value: 'private', icon: 'lock', hint: 'Only shown in More → Private' },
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
    if (v === 'private') { finish(); act(items, `${plural(items.length, 'item')} moved to Private (More → Private)`, i => { i.private = true; }); }
    if (v === 'public') { finish(); act(items, `${plural(items.length, 'item')} back in the closet`, i => { i.private = false; }); }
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
const { state, byId, displayName, sourceLabel, washEveryOf, costPerWear, saveItem, deleteItem, newItem, fullUrl, photoBlob, todayISO, savePhoto, uid, distinct, wholeOf, visible } = __m['js/store.js'];
const { GROUP, ATTRS, MEASURES, WASH_STATES, siteFromUrl } = __m['js/taxonomy.js'];
const { h, mount, icon, navigate, goBack, openSheet, confirmDialog, choose, askText, toast, swatch, fmtDate, relDays, money, fromCm, plural, refresh, thumbEl } = __m['js/ui.js'];
const { wearOn, unwear, washTo, retireFlow, restoreItems, moveFlow, act } = __m['js/actions.js'];
const { outfitsWith, outfitName, pickedItems, setPieces } = __m['js/looks.js'];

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
      h('p', { class: 'muted' }, [i.code, i.wholeSet ? 'Whole set' : g?.label, i.type, i.brand, i.size && `Size ${i.size}`].filter(Boolean).join(' · '))),
    retired ? h('div', { class: 'banner warn' }, icon('archive', 18),
      h('div', { class: 'banner-text' }, h('strong', {}, `Retired: ${i.retired?.reason || ''}`), h('span', {}, [i.retired?.date && fmtDate(i.retired.date), i.retired?.note].filter(Boolean).join(' · '))),
      h('div', { class: 'banner-actions' }, h('button', { class: 'btn small primary', type: 'button', onclick: () => restoreItems([i]) }, 'Restore'))) : null,
    retired ? null : wearCard(i),
    retired ? null : tryCard(i),
    setCard(i),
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

// Try-on: view this item on you inside an outfit, and the outfits it is already part of.
function tryCard(i) {
  if (i.wholeSet) {
    // the set is shown on you with its pieces' cut-outs
    const pieces = setPieces(i.set), ready = pieces.filter(p => p.fit?.cutoutId).length;
    return h('section', { class: 'card-box try-box' },
      h('div', { class: 'row gap8 wrap' },
        h('button', { class: 'btn primary', type: 'button', disabled: !pieces.length, onclick: () => navigate('#/outfit/new?set=' + encodeURIComponent(i.set)) }, icon('person', 18), 'View the set on me')),
      h('div', { class: 'try-line' }, pieces.length && ready === pieces.length
        ? h('span', { class: 'small' }, icon('check', 14), ' Ready for try-on, using its pieces')
        : h('span', { class: 'small muted' }, `${ready} of ${plural(pieces.length, 'piece')} ready for try-on`)));
  }
  const fits = !!i.fit?.cutoutId;
  const outfits = outfitsWith(i.id);
  return h('section', { class: 'card-box try-box' },
    h('div', { class: 'row gap8 wrap' },
      h('button', { class: 'btn primary', type: 'button', onclick: () => navigate('#/outfit/new?item=' + encodeURIComponent(i.id)) }, icon('person', 18), 'View on me / make an outfit')),
    h('div', { class: 'try-line' },
      fits
        ? h('span', { class: 'small' }, icon('check', 14), ' Ready for try-on')
        : h('span', { class: 'small muted' }, i.photoIds.length ? 'Cut it out of its photo once to show it on you.' : 'Add a photo to try it on.'),
      i.photoIds.length ? h('button', { class: 'link-btn small', type: 'button', onclick: () => navigate('#/fit/' + encodeURIComponent(i.id)) }, fits ? 'Redo cut-out' : 'Prepare for try-on') : null),
    outfits.length ? h('div', { class: 'mt8' },
      h('div', { class: 'small muted' }, `In ${plural(outfits.length, 'outfit')}`),
      h('div', { class: 'strip' }, outfits.map(o => h('button', { class: 'mini-card', type: 'button', onclick: () => navigate('#/outfit/' + o.id) },
        h('div', { class: 'mini-collage' }, pickedItems(o.pick).slice(0, 4).map(x => thumbEl(x, 'collage-img'))),
        h('span', { class: 'mini-name' }, outfitName(o)))))) : null);
}

// Sets / co-ords: the whole set and its pieces. Each piece is still its own item to mix freely.
function setCard(i) {
  if (!i.set) return null;
  const pieces = setPieces(i.set).filter(visible), whole = [wholeOf(i.set)].filter(x => x && visible(x))[0];
  const tile = (x, label) => h('button', { class: 'mini-card', type: 'button', onclick: () => navigate('#/item/' + x.id) },
    h('div', { class: 'mini-collage' }, thumbEl(x, 'collage-img')),
    h('span', { class: 'mini-name' }, label || displayName(x)));
  const inCloset = h('button', { class: 'link-btn small', type: 'button', onclick: () => { state.ui.q = i.set; state.ui.filters = {}; state.ui.view = 'all'; navigate('#/'); } }, 'Show the set in the closet');
  if (i.wholeSet) {
    return h('section', { class: 'card-box' },
      h('h3', {}, 'Pieces in this set'),
      h('p', { class: 'muted small' }, pieces.length
        ? `Each piece is also its own item, so you can mix it with your other clothes. Marking the set worn, washed or moved does the same to ${pieces.length === 1 ? 'the piece' : `all ${pieces.length} pieces`}.`
        : 'No pieces yet: add each piece as its own item with the same set name.'),
      pieces.length ? h('div', { class: 'strip' }, pieces.map(x => tile(x))) : null,
      h('div', { class: 'row gap8 wrap mt8' }, inCloset));
  }
  const others = pieces.filter(x => x.id !== i.id);
  return h('section', { class: 'card-box' },
    h('h3', {}, 'Part of a set'),
    h('p', { class: 'muted small' }, `${i.set}: ${plural(pieces.length, 'piece')}${whole ? ', and the whole set as one entry' : ''}. Wear them together, or mix this piece with your other clothes.`),
    whole || others.length ? h('div', { class: 'strip' }, [whole ? tile(whole, 'Whole set') : null, ...others.map(x => tile(x))]) : null,
    h('div', { class: 'row gap8 wrap mt8' },
      others.length ? h('button', { class: 'btn small', type: 'button', onclick: () => navigate('#/outfit/new?set=' + encodeURIComponent(i.set)) }, icon('person', 16), 'Wear the whole set') : null,
      inCloset));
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
    i.private === true
      ? { label: 'Show in the closet again', value: 'public', icon: 'lock', hint: 'It is private now: only in More → Private' }
      : { label: 'Make private', value: 'private', icon: 'lock', hint: 'Hide it from the closet, search, Care and outfits' },
    i.status === 'retired'
      ? { label: 'Restore to closet', value: 'restore', icon: 'restore' }
      : { label: 'Retire…', value: 'retire', icon: 'archive', hint: 'Torn, donated, not wearing again…' },
    { label: 'Delete permanently', value: 'delete', icon: 'trash', danger: true },
  ]);
  if (v === 'edit') navigate('#/edit/' + i.id);
  if (v === 'private' || v === 'public') {
    const was = i.private;
    i.private = v === 'private';
    await saveItem(i);
    toast(i.private ? 'Private now: find it in More → Private' : 'Back in the closet', { action: 'Undo', onAction: async () => { i.private = was; await saveItem(i); refresh(); } });
    refresh();
  }
  if (v === 'retire') retireFlow([i]);
  if (v === 'restore') restoreItems([i]);
  if (v === 'dup') {
    const copy = newItem({
      ...structuredClone(i), id: uid(), createdAt: Date.now(), name: i.name ? i.name + ' (copy)' : '',
      photoIds: [], fit: null, wears: 0, wearLog: [], lastWorn: '', favorite: false, status: 'active', retired: null,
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
  let privacyTouched = false;
  if (!existing && (state.ui.privateOpen || draft.group === 'lingerie')) draft.private = true;   // added from More → Private, or innerwear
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
    if (!existing && !privacyTouched && v === 'lingerie') { draft.private = true; privSwitch.classList.add('on'); privSwitch.setAttribute('aria-checked', 'true'); }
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

  // ---------- set & sheet id ----------
  const setNames = distinct(i => i.set);
  const setInput = bind(h('input', { class: 'input', type: 'text', value: draft.set || '', list: 'dl-set', autocomplete: 'off', placeholder: 'e.g. Pink crepe top & palazzo set' }), v => { draft.set = v; });
  const codeInput = bind(h('input', { class: 'input narrow', type: 'text', value: draft.code || '', autocomplete: 'off', placeholder: 'W016' }), v => { draft.code = v; });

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

  const privRow = toggle('Private', 'Only shown in More → Private: not in the closet, search, Care or outfits. Innerwear is private by default.', () => draft.private === true, v => { draft.private = v; privacyTouched = true; });
  const privSwitch = privRow.querySelector('.switch');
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
    section('Set & sheet ID',
      field('Part of a set', h('div', {}, setInput, h('datalist', { id: 'dl-set' }, setNames.map(v => h('option', { value: v })))),
        'For a co-ord, suit or lehenga set: give every piece the same set name. Each piece stays its own item, so you can also wear it with other clothes.'),
      toggle('This entry is the whole set', 'Turn on for one entry that shows the set as sold (shop photos, price). Its pieces stay separate items with the same set name. Marking it worn or washed does the same to its pieces.', () => !!draft.wholeSet, v => { draft.wholeSet = v; }),
      field('Sheet ID', codeInput, 'Optional: the row ID from your wardrobe sheet, e.g. W016.')),
    section('Privacy', privRow),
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
      draft.set = (draft.set || '').trim();
      if (!draft.set) draft.wholeSet = false;
      draft.code = (draft.code || '').trim();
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
const { state, displayName, washEveryOf, isActive, visible, distinct, todayISO } = __m['js/store.js'];
const { h, mount, icon, navigate, thumbEl, relDays, plural, askText } = __m['js/ui.js'];
const { washTo, act } = __m['js/actions.js'];

function renderCare(root) {
  const items = state.items.filter(i => isActive(i) && visible(i));
  const washable = items.filter(i => !i.wholeSet); // a whole set is washed as its pieces, which are listed
  const needs = washable.filter(i => i.wash.state === 'needs_wash');
  const laundry = washable.filter(i => i.wash.state === 'laundry');
  const tailor = items.filter(i => i.flags.tailor);
  const alter = items.filter(i => i.flags.alter && !i.flags.tailor);
  const repair = items.filter(i => i.flags.repair);
  const lent = items.filter(i => i.flags.lent);
  const worn = washable.filter(i => i.wash.state === 'worn');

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
const { state, isActive, visible, isReady, isForgotten, displayName, costPerWear, sortItems } = __m['js/store.js'];
const { GROUPS } = __m['js/taxonomy.js'];
const { h, mount, icon, goBack, navigate, thumbEl, money, plural, relDays, swatch } = __m['js/ui.js'];

function renderInsights(root) {
  const active = state.items.filter(i => isActive(i) && visible(i));
  const retired = state.items.filter(i => !isActive(i) && visible(i));
  mount(root, h('header', { class: 'bar' }, h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Back', onclick: () => goBack('#/more') }, icon('back', 22)), h('div', { class: 'bar-title' }, 'Insights')));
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
const { h, mount, icon, navigate, choose, confirmDialog, askText, toast, chipGroup, refresh, fmtDate, plural } = __m['js/ui.js'];
const { exportBackup, importBackup } = __m['js/backup.js'];
const { looks } = __m['js/looks.js'];

const APP_VERSION = '1.6 · Styled looks';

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
      { label: 'Add to what’s on this phone', value: 'merge', icon: 'plus', hint: 'New clothes are added. Clothes already here get the new details and photos, and keep their wears, wash state and condition.' },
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
      toast(mode === 'merge'
        ? `Added ${plural(r.added, 'item')}, updated ${r.updated}, ${plural(r.photos, 'photo')}${r.outfits ? `, ${plural(r.outfits, 'set outfit')}` : ''}`
        : `Restored ${plural(r.items, 'item')} and ${plural(r.photos, 'photo')}`, { duration: 5000 });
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
  h('div', { class: 'simple-list' },
    h('button', { class: 'simple-row', type: 'button', onclick: () => navigate('#/insights') }, icon('chart', 18), h('span', { class: 'grow' }, 'Insights'), h('span', { class: 'muted small' }, 'Most and least worn, cost per wear')),
    h('button', { class: 'simple-row', type: 'button', onclick: () => navigate('#/me') }, icon('person', 18), h('span', { class: 'grow' }, 'You, for try-on'), h('span', { class: 'muted small' }, 'Photo or dummy, measurements')),
    h('button', { class: 'simple-row', type: 'button', onclick: () => navigate('#/outfits') }, icon('outfit', 18), h('span', { class: 'grow' }, 'Outfits'), h('span', { class: 'muted small' }, plural(looks.outfits.length, 'outfit'))),
    h('button', { class: 'simple-row', type: 'button', onclick: () => navigate('#/private') }, icon('lock', 18), h('span', { class: 'grow' }, 'Private'), h('span', { class: 'muted small' }, 'Innerwear and anything you hide')))),

    h('section', { class: 'card-box' },
      h('h3', {}, icon('download', 18), ' Backup'),
      h('p', {}, 'Everything is stored only on this phone. Nothing is uploaded unless you share it yourself. If the phone is lost or the browser data is cleared, it’s gone. Save a backup now and then. It’s one file with all details and photos. Keep it in Google Drive, iCloud Drive, or send it to yourself.'),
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

    h('p', { class: 'muted small center' }, `Wardrobe ${APP_VERSION}. Your data stays on this device, except what you choose to share.`),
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
  await db.del('kv', 'outfits'); await db.del('kv', 'me'); await db.del('kv', 'styleDraft');
  looks.outfits = []; looks.me = null;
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

// ---- js/views/outfits.js ----
__m['js/views/outfits.js'] = (() => {
// Saved outfits, plus the way in to "you, for try-on".
const { state, isReady, thumbUrl, visible } = __m['js/store.js'];
const { looks, outfitName, pickedItems, meReady } = __m['js/looks.js'];
const { pickKey, getDraft, clearDraft } = __m['js/style.js'];
const { h, mount, icon, navigate, thumbEl, plural, relDays, chipGroup } = __m['js/ui.js'];

function renderOutfits(root) {
  const me = looks.me;
  let occ = state.ui.outfitOcc || null;
  const list = h('div', { class: 'outfit-grid' });

  function paint() {
    const all = looks.outfits.slice().sort((a, b) => (b.lastWorn || '').localeCompare(a.lastWorn || '') || b.updatedAt - a.updatedAt);
    const shown = occ ? all.filter(o => o.occasions?.includes(occ)) : all;
    list.replaceChildren(...shown.map(card));
    if (!all.length) {
      list.replaceChildren(h('div', { class: 'empty' },
        h('div', { class: 'big-emoji' }, '👗'),
        h('h2', {}, 'No outfits yet'),
        h('p', { class: 'muted' }, 'Put together a top, bottom, shoes and more, or a dress, and see it on you. Or open any item and tap “View on me”.'),
        h('button', { class: 'btn primary', type: 'button', onclick: () => navigate('#/outfit/new') }, icon('plus', 18), 'Create an outfit')));
    } else if (!shown.length) list.replaceChildren(h('p', { class: 'muted' }, 'No outfits for this occasion yet.'));
  }

  // the newest AI picture, if it still shows the same pieces
  function cover(o) {
    const pic = (o.styled || []).filter(p => p.pick === pickKey(o.pick)).pop();
    if (!pic) return null;
    const img = h('img', { alt: '' });
    thumbUrl(pic.id).then(u => { if (u) img.src = u; });
    return h('div', { class: 'collage ai-cover' }, img);
  }

  function card(o) {
    const items = pickedItems(o.pick).filter(visible);
    const ready = items.length && items.every(isReady);
    const gone = Object.values(o.pick).flat().filter(Boolean).length - items.length;
    return h('button', { class: 'outfit-card', type: 'button', onclick: () => navigate('#/outfit/' + o.id) },
      cover(o) || h('div', { class: 'collage n' + Math.min(4, items.length) }, items.slice(0, 4).map(i => thumbEl(i, 'collage-img'))),
      h('div', { class: 'outfit-info' },
        h('strong', { class: 'outfit-name' }, outfitName(o)),
        h('span', { class: 'muted small' }, [o.wears ? `Worn ${plural(o.wears, 'time')}` : 'Not worn yet', o.lastWorn && relDays(o.lastWorn)].filter(Boolean).join(' · ')),
        ready ? h('span', { class: 'pill ok' }, 'Ready to wear') : h('span', { class: 'pill' }, gone ? 'A piece was deleted' : 'A piece needs washing')));
  }

  // an outfit was sent to ChatGPT and its picture hasn't come back yet
  const waiting = h('div', {});
  getDraft().then(d => {
    if (!d || !pickedItems(d.o.pick).length || (!d.isNew && !looks.outfits.some(o => o.id === d.o.id))) return;
    mount(waiting, h('div', { class: 'banner mt8' }, icon('sparkle', 18),
      h('div', { class: 'banner-text' }, h('strong', {}, 'Got the picture from ChatGPT?'), h('span', {}, outfitName(d.o))),
      h('div', { class: 'banner-actions' },
        h('button', { class: 'btn small primary', type: 'button', onclick: () => navigate(`#/outfit/${d.isNew ? 'new' : d.o.id}?draft=1`) }, 'Add it'),
        h('button', { class: 'btn small', type: 'button', onclick: async () => { await clearDraft(); waiting.replaceChildren(); } }, 'Dismiss'))));
  });

  const occs = [...new Set(looks.outfits.flatMap(o => o.occasions || []))];
  mount(root,
    h('header', { class: 'page-head' },
      h('div', { class: 'title-row' }, h('h1', {}, 'Outfits'),
        h('button', { class: 'btn small', type: 'button', onclick: () => navigate('#/outfit/new?shuffle=1') }, icon('shuffle', 16), 'Surprise me'))),
    h('button', { class: 'me-card', type: 'button', onclick: () => navigate('#/me') },
      icon('person', 26),
      h('span', { class: 'me-card-text' },
        h('strong', {}, meReady() ? (me.mode === 'photo' ? 'Trying on: your photo' : 'Trying on: dummy') : 'Set up try-on'),
        h('span', { class: 'muted small' }, meReady()
          ? `${me.heightCm} cm${me.bust ? ` · ${me.bust}-${me.waist || '?'}-${me.hip || '?'}` : ''} · tap to change`
          : 'Use your photo, or a dummy with your height and measurements')),
      icon('back', 18, 'flip')),
    waiting,
    looks.outfits.length ? h('button', { class: 'btn primary big wide', type: 'button', onclick: () => navigate('#/outfit/new') }, icon('plus', 20), 'Create an outfit') : null,
    occs.length ? chipGroup({ options: occs, selected: occ, wrap: false, onChange: v => { occ = v; state.ui.outfitOcc = v; paint(); } }) : null,
    list);
  paint();
}

return { renderOutfits };
})();

// ---- js/views/outfit.js ----
__m['js/views/outfit.js'] = (() => {
// Outfit builder: pick a piece for each slot (layer, top, dress, bottom, shoes, bag…) and see it on you.
const { state, visible, byId, displayName, isReady, todayISO, thumbUrl, fullUrl, photoBlob, savePhoto, deletePhotos, saveSettings, uid, saveItems, addWear } = __m['js/store.js'];
const { OCCASIONS, WASH_LABEL } = __m['js/taxonomy.js'];
const { looks, SLOTS, slotOf, candidates, emptyPick, newOutfit, setSlot, pickFor, pickedItems, slotItemIds, outfitName, autoName, saveOutfit, deleteOutfit, addOutfitWear, shufflePick, meReady, setPieces, pickForItems } = __m['js/looks.js'];
const { styleItems, styleFiles, styleMessage, pickKey, missingParts, defaultFill, FILL, AI_PICKS, setDraft, clearDraft } = __m['js/style.js'];
const { processPhoto } = __m['js/images.js'];
const { prepareBase, buildLayers, composite, hitTest, loadImage } = __m['js/tryon.js'];
const { h, mount, icon, navigate, goBack, toast, openSheet, confirmDialog, choose, chipGroup, thumbEl, setLeaveGuard, refresh, plural, relDays } = __m['js/ui.js'];

function renderOutfit(root, id, params, draft) {
  const existing = id !== 'new' ? looks.outfits.find(o => o.id === id) : null;
  if (id !== 'new' && !existing) {
    mount(root, h('div', { class: 'empty' }, h('h2', {}, 'Outfit not found'),
      h('button', { class: 'btn', type: 'button', onclick: () => navigate('#/outfits', { replace: true }) }, 'All outfits')));
    return;
  }
  const startItem = params.get('item') ? byId(params.get('item')) : null;
  const startSet = params.get('set') ? setPieces(params.get('set')) : [];
  const o = draft ? structuredClone(draft) : existing ? structuredClone(existing)
    : newOutfit(startSet.length ? pickForItems(startSet) : startItem ? pickFor(startItem) : emptyPick());
  if (!existing && startSet.length) o.name = params.get('set');
  if (!existing && params.get('shuffle')) o.pick = shufflePick(o.pick);
  const pinned = new Set(startSet.length ? startSet.map(slotOf) : startItem ? [slotOf(startItem)] : []);
  let dirty = !!draft;
  const isNew = !existing;
  let mode = state.ui.outfitMode || 'me';           // 'me' | 'flat' | 'ai'
  if (draft) mode = 'ai';
  else if (mode === 'ai' && !o.styled?.length) mode = 'me';
  let adjusting = false, selected = null;
  let pending = null;                               // picture brought back from ChatGPT, not kept yet
  setLeaveGuard(() => pending ? confirm('Leave without saving the picture?') : !dirty || isNew && !pickedItems(o.pick).length || confirm('Leave without saving this outfit?'));

  // ---------- canvas ----------
  const canvas = h('canvas', { class: 'look-canvas', 'aria-label': 'Outfit preview' });
  const ctx = canvas.getContext('2d');
  const aiBox = h('div', {});
  const stage = h('div', { class: 'look-stage' }, canvas, aiBox);
  const below = h('div', { class: 'look-below' });
  const modeSeg = h('div', { class: 'seg seg3', role: 'group', 'aria-label': 'Preview' });
  const slotsBox = h('div', { class: 'slots' });
  const titleEl = h('div', { class: 'bar-title' });
  const foot = h('div', { class: 'form-foot look-foot' });
  let base = null, boxes = [], layerCache = new Map(), baseKey = '', renderSeq = 0, last = null;

  const changed = () => { dirty = true; paintTitle(); paintFoot(); draw(); paintSlots(); };
  function paintTitle() { titleEl.textContent = (isNew ? 'New outfit' : outfitName(o)) + (dirty && !isNew ? ' •' : ''); }

  function paintMode() {
    modeSeg.replaceChildren(...[['me', 'On me', 'person'], ['flat', 'Flat lay', 'image'], ['ai', 'AI look', 'sparkle']].map(([k, label, ic]) =>
      h('button', { class: 'seg-btn' + (mode === k ? ' on' : ''), type: 'button', 'aria-pressed': String(mode === k), onclick: () => { mode = k; state.ui.outfitMode = k; adjusting = false; selected = null; paintMode(); draw(); } }, icon(ic, 16), label)));
  }

  async function draw() {
    const seq = ++renderSeq;
    const items = pickedItems(o.pick);
    canvas.style.display = mode === 'ai' ? 'none' : '';
    if (mode !== 'ai') aiBox.replaceChildren();
    if (mode === 'ai') { stage.classList.remove('adjusting'); await paintAi(seq); return; }
    if (mode === 'flat') {
      stage.classList.remove('adjusting');
      await flatLay(canvas, items, o.tuck);
      if (seq !== renderSeq) return;
      below.replaceChildren(items.length ? h('p', { class: 'muted small' }, 'All pieces side by side. Switch to “On me” to see them worn.') : emptyHint());
      return;
    }
    const me = looks.me;
    if (!me || !meReady()) {
      canvas.width = 600; canvas.height = 300;
      ctx.clearRect(0, 0, 600, 300);
      below.replaceChildren(h('div', { class: 'banner' }, icon('person', 18),
        h('div', { class: 'banner-text' }, h('strong', {}, 'Set up “you” first'), h('span', {}, 'Use your own photo, or a dummy made from your height and measurements.')),
        h('div', { class: 'banner-actions' }, h('button', { class: 'btn small primary', type: 'button', onclick: () => navigate('#/me') }, 'Set up'))));
      return;
    }
    const key = JSON.stringify([me.mode, me.photoId, me.points, me.heightCm, me.bust, me.waist, me.hip]);
    if (key !== baseKey) {
      try { base = await prepareBase(me); } catch { base = null; }
      if (seq !== renderSeq) return;
      baseKey = key; layerCache = new Map();
    }
    if (!base) { below.replaceChildren(h('p', { class: 'muted' }, 'Your photo could not be opened. Set it again in “You, for try-on”.')); return; }
    const res = await buildLayers(base, me, items, o.tuck, layerCache);
    if (seq !== renderSeq) return;
    last = res;
    if (canvas.width !== base.W || canvas.height !== base.H) { canvas.width = base.W; canvas.height = base.H; }
    boxes = composite(ctx, base, res.layers, o.adjust, res.lines.H, adjusting ? selected : null);
    stage.classList.toggle('adjusting', adjusting);
    paintBelow(res, items);
  }

  function paintBelow(res, items) {
    const parts = [];
    if (!items.length) parts.push(emptyHint());
    if (res.missing.length) {
      parts.push(h('div', { class: 'card-box need-cut' },
        h('p', { class: 'small' }, h('strong', {}, plural(res.missing.length, 'piece') + ' not shown yet. '), 'Each piece needs a one-time cut-out from its photo.'),
        h('div', { class: 'strip' }, res.missing.map(i => h('button', { class: 'mini-card', type: 'button', onclick: () => navigate('#/fit/' + i.id) },
          thumbEl(i, 'mini-img'), h('span', { class: 'mini-name' }, 'Prepare: ' + displayName(i)))))));
    }
    if (res.layers.length) {
      parts.push(h('div', { class: 'row wrap gap8' },
        h('button', { class: 'btn small' + (adjusting ? ' primary' : ''), type: 'button', 'aria-pressed': String(adjusting), onclick: () => { adjusting = !adjusting; if (!adjusting) selected = null; draw(); } }, icon('move', 16), adjusting ? 'Done moving' : 'Move / resize'),
        o.pick.top && o.pick.bottom ? h('button', { class: 'btn small' + (o.tuck ? ' primary' : ''), type: 'button', 'aria-pressed': String(o.tuck), onclick: () => { o.tuck = !o.tuck; changed(); } }, o.tuck ? 'Top tucked in' : 'Tuck top in') : null,
        h('button', { class: 'btn small', type: 'button', onclick: () => navigate('#/me') }, icon('person', 16), 'Change “me”')));
      if (adjusting) {
        const sel = selected && res.layers.find(l => l.id === selected);
        parts.push(h('div', { class: 'adjust-bar' },
          sel ? h('span', { class: 'small' }, h('strong', {}, displayName(sel.item))) : h('span', { class: 'small muted' }, 'Tap a piece, then drag it. Pinch or use − / + to resize.'),
          sel ? h('div', { class: 'row gap6' },
            h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Smaller', onclick: () => scaleSel(1 / 1.05) }, icon('minus', 18)),
            h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Bigger', onclick: () => scaleSel(1.05) }, icon('plus', 18)),
            h('button', { class: 'btn small', type: 'button', onclick: () => { delete o.adjust[selected]; changed(); } }, 'Reset')) : null));
      }
    }
    const notes = res.notes.filter(n => pickedItems(o.pick).some(i => i.id === n.id));
    if (notes.length) parts.push(h('ul', { class: 'fit-notes' }, notes.map(n => h('li', { class: n.warn ? 'warn' : '' }, n.text))));
    const unready = pickedItems(o.pick).filter(i => !isReady(i));
    if (unready.length) parts.push(h('p', { class: 'small warn-text' }, 'Not ready to wear: ' + unready.map(i => `${displayName(i)} (${i.flags.tailor ? 'needs alteration' : i.flags.lent ? 'lent' : WASH_LABEL[i.wash.state].toLowerCase()})`).join(', ')));
    if (base && !base.photo && res.layers.length) parts.push(h('p', { class: 'muted small' }, 'Shown on the dummy at real size. Add your photo in “Change me” to see it on you.'));
    below.replaceChildren(...parts);
  }
  // ---------- AI look: a picture made in ChatGPT from this outfit's photos ----------
  let shownId = null;
  async function paintAi(seq) {
    if (pending) {
      const all = pending.list, at = Math.min(pending.at || 0, all.length - 1);
      aiBox.replaceChildren(h('img', { class: 'look-ai', src: all[at].url, alt: 'New picture, not saved yet' }));
      const n = all.length;
      below.replaceChildren(
        n > 1 ? h('div', { class: 'strip' }, all.map((p, k) => h('button', { class: 'ai-thumb' + (k === at ? ' on' : ''), type: 'button', 'aria-label': `New picture ${k + 1}`, onclick: () => { pending.at = k; draw(); } }, h('img', { src: p.url, alt: '' })))) : null,
        n > 1 ? h('button', { class: 'link-btn small', type: 'button', onclick: () => { URL.revokeObjectURL(all[at].url); all.splice(at, 1); pending.at = Math.max(0, at - 1); draw(); } }, `Leave this one out (keep the other ${n - 1})`) : null,
        h('button', { class: 'btn primary wide', type: 'button', onclick: savePending }, icon('check', 18), (isNew ? 'Save as outfit' : 'Save to this outfit') + (n > 1 ? ` (${n} pictures)` : '')),
        h('div', { class: 'row wrap gap8' },
          h('button', { class: 'btn small', type: 'button', onclick: () => { dropPending(); draw(); styleFlow(); } }, icon('sparkle', 16), 'Try again'),
          h('button', { class: 'btn small', type: 'button', onclick: async () => { dropPending(); await clearDraft(); draw(); toast('Picture not kept'); } }, icon('trash', 16), 'Don’t keep')),
        h('p', { class: 'muted small' }, isNew ? 'Love it? Save it, and this outfit goes into your Outfits with this picture. Nothing is saved until you do.' : 'Not saved yet.'));
      return;
    }
    const pics = o.styled || [];
    const cur = pics.find(p => p.id === shownId) || pics[pics.length - 1];
    const urls = await Promise.all(pics.map(p => thumbUrl(p.id)));
    const url = cur && await fullUrl(cur.id);
    if (seq !== renderSeq) return;
    aiBox.replaceChildren(url ? h('img', { class: 'look-ai', src: url, alt: 'AI picture of this outfit' })
      : h('div', { class: 'look-ai-empty' }, icon('sparkle', 30), h('p', {}, h('strong', {}, 'See this outfit in a realistic photo')),
        h('p', { class: 'muted small' }, 'Made from your clothes photos, on a made-up model or on you.')));
    const input = h('input', { type: 'file', accept: 'image/*', multiple: true, hidden: true, onchange: () => { const fs = [...input.files]; input.value = ''; if (fs.length) preview(fs); } });
    below.replaceChildren(...[
      cur && cur.pick !== pickKey(o.pick) ? h('p', { class: 'small warn-text' }, 'You changed the outfit after this picture was made.') : null,
      h('button', { class: 'btn primary wide', type: 'button', onclick: styleFlow }, icon('sparkle', 18), pics.length ? 'Make another with ChatGPT' : 'Style with ChatGPT'),
      h('div', { class: 'row wrap gap8' },
        h('button', { class: 'btn small', type: 'button', onclick: () => input.click() }, icon('image', 16), 'Add the finished pictures'),
        cur ? h('button', { class: 'btn small', type: 'button', onclick: () => removeStyled(cur) }, icon('trash', 16), 'Delete picture') : null),
      input,
      pics.length > 1 ? h('div', { class: 'strip' }, pics.map((p, k) => h('button', { class: 'ai-thumb' + (p === cur ? ' on' : ''), type: 'button', 'aria-label': `Picture ${k + 1}`, onclick: () => { shownId = p.id; draw(); } }, h('img', { src: urls[k], alt: '' })))) : null,
      cur ? h('p', { class: 'muted small' }, 'An AI picture shows the style, not the real fit. For lengths and fit, use “On me”.') : null,
    ].filter(Boolean));
  }

  async function styleFlow() {
    if (!styleItems(o.pick).length) { toast('Pick at least one piece that isn’t innerwear'); return; }
    styleSheet();
  }

  function dropPending() { if (pending) pending.list.forEach(p => URL.revokeObjectURL(p.url)); pending = null; }

  // Show the picture first; it is only kept when the user says so.
  async function preview(files) {
    const list = [];
    for (const file of files) {
      const url = URL.createObjectURL(file);
      try { const im = new Image(); im.src = url; await im.decode(); list.push({ blob: file, url }); } catch { URL.revokeObjectURL(url); }
    }
    if (!list.length) { toast('These pictures could not be opened'); return; }
    if (list.length < files.length) toast(`${files.length - list.length} could not be opened`);
    dropPending();
    pending = { list, at: 0, pick: pickKey(o.pick) };
    draw();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function savePending() {
    const p = pending;
    if (!p) return;
    pending = null;
    state.ui.outfitMode = 'ai';                      // the saved outfit opens on its picture
    if (await addStyled(p.list.map(x => x.blob), p.pick)) p.list.forEach(x => URL.revokeObjectURL(x.url)); else { pending = p; draw(); }
  }

  function styleSheet() {
    const list = styleItems(o.pick);
    const hidden = pickedItems(o.pick).length - list.length;
    const canMe = !!looks.me?.photoId;
    let who = canMe && state.settings.styleWho === 'me' ? 'me' : 'model';
    let files = [], seq = 0, urls = [];
    const pics = h('div', { class: 'send-pics' });
    const text = h('textarea', { class: 'input', rows: 9, 'aria-label': 'Message' });
    const send = h('button', { class: 'btn primary', type: 'button', disabled: true, onclick: sendIt }, icon('share', 18), 'Send to ChatGPT');
    const gaps = missingParts(list), fill = {};
    gaps.forEach(g => { fill[g] = defaultFill(list, g); });
    let noPhoto = [];
    let looksN = state.settings.styleLooks === 1 ? 1 : 5;
    const write = () => { text.value = styleMessage(list, { who, tuck: o.tuck, missing: noPhoto, fill, looks: looksN }); };
    const free = () => { urls.forEach(URL.revokeObjectURL); urls = []; };
    async function prepare() {
      const mine = ++seq;
      send.disabled = true;
      pics.replaceChildren(h('div', { class: 'spinner' }));
      const r = await styleFiles(list, who);
      if (mine !== seq) return;
      free();
      files = r.files;
      urls = files.map(f => URL.createObjectURL(f));
      pics.replaceChildren(...urls.map((u, k) => h('img', { src: u, alt: files[k].name.includes('me') ? 'Your photo' : 'Your clothes' })));
      noPhoto = r.missing;
      if (noPhoto.length) pics.append(h('p', { class: 'muted small' }, 'Sent as a description, without a photo: ' + noPhoto.map(displayName).join(', ')));
      write();
      send.disabled = false;
    }
    const copy = async () => { try { await navigator.clipboard.writeText(text.value); return true; } catch { return false; } };
    function savePics() {
      files.forEach((f, k) => { const a = h('a', { href: urls[k], download: f.name }); document.body.append(a); a.click(); a.remove(); });
    }
    async function sendIt() {
      const copied = copy();                           // some apps drop the text that comes with a picture
      const data = files.length ? { files, text: text.value } : { text: text.value };
      if (navigator.canShare && navigator.canShare(data)) {
        setDraft(structuredClone(o), isNew);             // the phone may close this page while ChatGPT is open
        try { await navigator.share(data); } catch (e) {
          if (e.name !== 'AbortError') toast('Sharing didn’t open. Use “Save pictures” and “Copy message” instead.', { duration: 7000 });
          return;
        }
        s.close();
        toast('When the pictures are ready, save them from ChatGPT, then come back and tap “Add the finished pictures”.', { duration: 9000 });
      } else {
        savePics();
        toast((await copied) ? 'Pictures saved and message copied. Add both in ChatGPT.' : 'Pictures saved. Copy the message and add both in ChatGPT.', { duration: 9000 });
      }
    }
    const whoChips = chipGroup({ options: [{ value: 'model', label: 'Made-up model' }, ...(canMe ? [{ value: 'me', label: 'My photo' }] : [])], selected: who, allowNone: false,
      onChange: v => { who = v; state.settings.styleWho = v; saveSettings(); prepare(); } });
    const s = openSheet({
      title: 'Style with ChatGPT', tall: true, onClose: () => { seq++; setTimeout(free, 60000); },
      body: h('div', {},
        h('p', { class: 'small' }, 'Only the pictures and message below are sent, and only when you tap Send and choose ChatGPT.'),
        h('div', { class: 'field' }, h('span', { class: 'field-label' }, 'Show it on'), whoChips,
          canMe ? null : h('small', { class: 'hint' }, 'To see it on you, add your photo in Outfits → try-on setup.')),
        h('div', { class: 'field' }, h('span', { class: 'field-label' }, 'How many looks'),
          chipGroup({ options: [{ value: 5, label: '5 looks' }, { value: 1, label: 'Just 1' }], selected: looksN, allowNone: false,
            onChange: v => { looksN = v; state.settings.styleLooks = v; saveSettings(); write(); } }),
          h('small', { class: 'hint' }, looksN > 1 ? 'Look 1 as you chose it; the others restyled with trending hair and accessories.' : '')),
        gaps.map(g => h('div', { class: 'field' }, h('span', { class: 'field-label' }, `No ${g === 'shoes' ? 'footwear' : g} picked. Pair it with`),
          chipGroup({ options: [...FILL[g].map(v => ({ value: v, label: v.replace(/^an? /, '').replace(/^./, c => c.toUpperCase()) })), AI_PICKS], selected: fill[g], allowNone: false, onChange: v => { fill[g] = v; write(); } }))),
        gaps.length ? h('button', { class: 'link-btn small', type: 'button', onclick: () => { s.close(); slotsBox.scrollIntoView({ behavior: 'smooth' }); } }, 'Or pick from my closet') : null,
        h('div', { class: 'field' }, h('span', { class: 'field-label' }, 'Pictures'), pics,
          hidden ? h('small', { class: 'hint' }, 'Innerwear is left out.') : null),
        h('div', { class: 'field' }, h('span', { class: 'field-label' }, 'Message (you can edit it)'), text),
        h('div', { class: 'row wrap gap8' },
          h('button', { class: 'btn small', type: 'button', onclick: async () => toast((await copy()) ? 'Message copied' : 'Could not copy. Select the text and copy it.') }, 'Copy message'),
          h('button', { class: 'btn small', type: 'button', onclick: savePics }, 'Save pictures')),
        h('p', { class: 'muted small' }, 'Send starts a new chat. To stay in one chat, tap “Copy message” and “Save pictures”, then add both in your old chat.')),
      footer: [h('button', { class: 'btn', type: 'button', onclick: () => s.close() }, 'Cancel'), send],
    });
    prepare().catch(() => { pics.replaceChildren(h('p', { class: 'muted' }, 'The pictures could not be made.')); });
  }

  async function addStyled(blobs, pick = pickKey(o.pick)) {
    const before = o.styled || [], ids = [];
    try {
      const now = Date.now();
      for (const [k, b] of blobs.entries()) {
        const { full, thumb } = await processPhoto(b);
        const id = uid();
        await savePhoto(id, 'outfit:' + o.id, full, thumb);
        ids.push(id);
        o.styled = [...(o.styled || []), { id, at: now + k, pick }];
      }
      shownId = ids[0];
      if (!(await saveFlow({ quiet: !isNew }))) { o.styled = before; await deletePhotos(ids); return false; }
      if (!isNew) draw();
      await clearDraft();
      const what = ids.length > 1 ? `${ids.length} pictures` : 'its picture';
      toast(isNew ? `Outfit saved with ${what}` : `${ids.length > 1 ? ids.length + ' pictures' : 'Picture'} saved to this outfit`);
      return true;
    } catch { o.styled = before; if (ids.length) await deletePhotos(ids); toast('The pictures could not be saved'); return false; }
  }
  async function removeStyled(p) {
    if (!(await confirmDialog('The outfit and clothes stay.', { title: 'Delete this picture?', ok: 'Delete', danger: true }))) return;
    o.styled = o.styled.filter(x => x.id !== p.id);
    shownId = null;
    await saveFlow({ quiet: true });
    await deletePhotos([p.id]);
    draw();
  }

  const emptyHint = () => h('p', { class: 'muted' }, 'Choose pieces below. Start with a dress, or a top and a bottom.');

  function scaleSel(f) {
    if (!selected) return;
    const a = o.adjust[selected] || { dx: 0, dy: 0, s: 1 };
    a.s = Math.min(2.5, Math.max(0.4, (a.s || 1) * f));
    o.adjust[selected] = a;
    changed();
  }

  // ---------- drag & pinch to adjust ----------
  const ptrs = new Map();
  let g = null;
  const toCanvas = e => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * canvas.width, y: (e.clientY - r.top) / r.height * canvas.height, k: canvas.width / r.width };
  };
  canvas.addEventListener('pointerdown', e => {
    if (!adjusting || mode !== 'me' || !last) return;
    e.preventDefault();
    try { canvas.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
    ptrs.set(e.pointerId, toCanvas(e));
    if (ptrs.size === 1) {
      const p = toCanvas(e);
      const hit = hitTest(boxes, p.x, p.y);
      if (hit) { selected = hit.id; }
      g = selected ? { kind: 'drag', p, a: { ...(o.adjust[selected] || { dx: 0, dy: 0, s: 1 }) } } : null;
      draw();
    } else if (ptrs.size === 2 && selected) {
      const [a, b] = [...ptrs.values()];
      g = { kind: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y), a: { ...(o.adjust[selected] || { dx: 0, dy: 0, s: 1 }) } };
    }
  });
  canvas.addEventListener('pointermove', e => {
    if (!ptrs.has(e.pointerId) || !g || !selected) return;
    ptrs.set(e.pointerId, toCanvas(e));
    const H = last.lines.H;
    if (g.kind === 'drag' && ptrs.size === 1) {
      const p = toCanvas(e);
      o.adjust[selected] = { ...g.a, dx: g.a.dx + (p.x - g.p.x) / H, dy: g.a.dy + (p.y - g.p.y) / H };
    } else if (g.kind === 'pinch' && ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      o.adjust[selected] = { ...g.a, s: Math.min(2.5, Math.max(0.4, (g.a.s || 1) * Math.hypot(a.x - b.x, a.y - b.y) / g.d)) };
    }
    boxes = composite(ctx, base, last.layers, o.adjust, H, selected);
  });
  const up = e => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.delete(e.pointerId);
    if (ptrs.size === 0 && g) { g = null; dirty = true; paintTitle(); paintFoot(); draw(); }
  };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);

  // ---------- slot pickers ----------
  const openSlots = new Set();
  const scrollMem = {};
  function paintSlots() {
    slotsBox.querySelectorAll('.slot-strip').forEach(st => { scrollMem[st.dataset.slot] = st.scrollLeft; });
    const rows = SLOTS.map(s => {
      const list = candidates(s.key);
      const chosen = slotItemIds(o.pick, s.key);
      if (!list.length && !chosen.length) return null;
      const collapsed = (s.key === 'inner' || s.key === 'extras') && !chosen.length && !openSlots.has(s.key);
      const head = h('div', { class: 'slot-head' },
        h('span', { class: 'slot-label' }, s.label),
        h('span', { class: 'muted small slot-chosen' }, chosen.map(byId).filter(Boolean).map(x => (visible(x) ? displayName(x) : 'Private item')).join(', ') || (s.key === 'one' && (o.pick.top || o.pick.bottom) ? 'Using top + bottom' : 'None')),
        collapsed ? h('button', { class: 'link-btn small', type: 'button', onclick: () => { openSlots.add(s.key); paintSlots(); } }, `Show ${list.length}`) : null);
      if (collapsed) return h('section', { class: 'slot' }, head);
      const strip = h('div', { class: 'slot-strip', 'data-slot': s.key, role: 'listbox', 'aria-label': s.label, 'aria-multiselectable': s.multi ? 'true' : null });
      if (!s.multi) strip.append(h('button', { class: 'slot-opt none' + (chosen.length ? '' : ' on'), type: 'button', role: 'option', 'aria-selected': String(!chosen.length), onclick: () => { setSlot(o.pick, s.key, null); changed(); } }, icon('x', 20), h('span', {}, 'None')));
      for (const i of list) {
        const on = chosen.includes(i.id);
        const ready = isReady(i);
        strip.append(h('button', {
          class: 'slot-opt' + (on ? ' on' : '') + (ready ? '' : ' unready'), type: 'button', role: 'option', 'aria-selected': String(on),
          'aria-label': displayName(i) + (ready ? '' : ' (not ready to wear)'),
          onclick: () => { if (on && !s.multi) setSlot(o.pick, s.key, null); else setSlot(o.pick, s.key, i.id); changed(); },
        }, thumbEl(i, 'slot-img'), i.fit?.cutoutId ? h('span', { class: 'slot-ok', title: 'Ready for try-on' }, icon('check', 12)) : null,
          ready ? null : h('span', { class: 'slot-flag' }, i.flags.tailor ? 'Alter' : i.flags.lent ? 'Lent' : 'Wash')));
      }
      return h('section', { class: 'slot' }, head, strip);
    }).filter(Boolean);
slotsBox.replaceChildren(...rows);
requestAnimationFrame(() => slotsBox.querySelectorAll('.slot-strip').forEach(st => {
  if (st.dataset.slot in scrollMem) { st.scrollLeft = scrollMem[st.dataset.slot]; return; }
  const on = st.querySelector('.slot-opt.on:not(.none)');
  if (on) st.scrollLeft = on.offsetLeft - st.offsetLeft - (st.clientWidth - on.offsetWidth) / 2;
}));
    if (!rows.length) slotsBox.replaceChildren(h('p', { class: 'muted' }, 'Add clothes to your closet to make outfits.'));
  }

  // ---------- actions ----------
  function paintFoot() {
    foot.replaceChildren(
      h('button', { class: 'btn', type: 'button', onclick: () => { o.pick = shufflePick(o.pick, pinned); changed(); } }, icon('shuffle', 18), 'Shuffle'),
      h('button', { class: 'btn', type: 'button', onclick: woreToday }, icon('calendar', 18), 'Wore today'),
      h('button', { class: 'btn primary grow', type: 'button', onclick: () => saveFlow() }, icon('check', 18), isNew ? 'Save' : (dirty ? 'Save changes' : 'Saved')));
  }

  async function saveFlow({ quiet } = {}) {
    if (!pickedItems(o.pick).length) { toast('Pick at least one piece'); return false; }
    if (isNew && !quiet) {
      const ok = await saveSheet();
      if (!ok) return false;
    }
    await saveOutfit(structuredClone(o));
    dirty = false;
    if (!quiet) toast('Outfit saved');
    if (isNew) { navigate('#/outfit/' + o.id, { replace: true }); return true; }
    paintTitle(); paintFoot();
    return true;
  }

  function saveSheet() {
    return new Promise(resolve => {
      let ok = false;
      const input = h('input', { class: 'input', type: 'text', value: o.name || '', placeholder: autoName(o.pick), enterkeyhint: 'done' });
      const occ = chipGroup({ options: OCCASIONS, selected: o.occasions, multi: true, onChange: v => { o.occasions = v; } });
      const s = openSheet({
        title: 'Save outfit',
        body: h('div', {},
          h('label', { class: 'field' }, h('span', { class: 'field-label' }, 'Name (optional)'), input),
          h('div', { class: 'field' }, h('span', { class: 'field-label' }, 'Good for'), occ)),
        footer: [
          h('button', { class: 'btn', type: 'button', onclick: () => s.close() }, 'Cancel'),
          h('button', { class: 'btn primary', type: 'button', onclick: () => { o.name = input.value.trim(); ok = true; s.close(); } }, 'Save'),
        ],
        onClose: () => resolve(ok),
      });
    });
  }

  async function woreToday() {
    const items = pickedItems(o.pick);
    if (!items.length) { toast('Pick at least one piece'); return; }
    if (pending) { toast('Save or discard the picture first'); return; }
    const today = todayISO();
    if (o.lastWorn === today && !(await confirmDialog('This outfit is already marked as worn today. Add another wear?', { title: 'Worn again today?', ok: 'Add wear' }))) return;
    const before = items.map(i => structuredClone(i));
    items.forEach(i => addWear(i, today));
    await saveItems(items);
    addOutfitWear(o, today);
    if (isNew) {
      const named = await saveFlow();
      if (!named) { await saveOutfit(structuredClone(o)); dirty = false; navigate('#/outfit/' + o.id, { replace: true }); }
    } else { await saveFlow({ quiet: true }); refresh(); }
    toast(`Marked worn today: ${plural(items.length, 'piece')}`, {
      action: 'Undo', onAction: async () => {
        await saveItems(before);
        const cur = looks.outfits.find(x => x.id === o.id);
        if (cur) { cur.wears = Math.max(0, cur.wears - 1); cur.wearLog.splice(cur.wearLog.lastIndexOf(today), 1); cur.lastWorn = cur.wearLog[cur.wearLog.length - 1] || ''; await saveOutfit(cur); }
        refresh(); toast('Undone');
      },
    });
  }

  async function share() {
    const items = pickedItems(o.pick);
    if (!items.length) return;
    if (mode === 'me' && last && base) composite(ctx, base, last.layers, o.adjust, last.lines.H, null);   // no selection outline in the picture
    const pics = o.styled || [];
    const pic = mode === 'ai' ? pics.find(p => p.id === shownId) || pics[pics.length - 1] : null;
    if (mode === 'ai' && !pic) { toast('No AI picture yet'); return; }
    const blob = pic ? await photoBlob(pic.id) : await new Promise(r => canvas.toBlob(r, 'image/jpeg', 0.9));
    if (adjusting) draw();
    const file = new File([blob], (outfitName(o).replace(/[^\w ]+/g, '').trim() || 'outfit') + '.jpg', { type: 'image/jpeg' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: outfitName(o) }); } catch { /* cancelled */ }
    } else {
      const a = h('a', { href: URL.createObjectURL(blob), download: file.name });
      document.body.append(a); a.click(); a.remove();
    }
  }

  function moreMenu() {
    const opts = [{ value: "share", label: "Share picture", icon: "share" }];
    if (!isNew) opts.push(
      { value: "rename", label: "Rename / occasions", icon: "edit" },
      { value: "copy", label: "Make a copy", icon: "restore" },
      { value: "delete", label: "Delete outfit", icon: "trash", danger: true });
    choose(outfitName(o), opts).then(async v => {
      if (v === "share") share();
      if (v === "rename" && await saveSheet()) { await saveFlow({ quiet: true }); toast("Saved"); }
      if (v === "copy") navigate("#/outfit/new?" + new URLSearchParams({ copy: o.id }));
      if (v === "delete") {
        if (!(await confirmDialog("The clothes stay in your closet.", { title: "Delete this outfit?", ok: "Delete", danger: true }))) return;
        await deleteOutfit(o.id); dirty = false; toast("Outfit deleted"); navigate("#/outfits", { replace: true });
      }
    });
  }
  
  const copyOf = params.get('copy') && looks.outfits.find(x => x.id === params.get('copy'));
  if (isNew && copyOf) { o.pick = structuredClone(copyOf.pick); o.tuck = copyOf.tuck; o.adjust = structuredClone(copyOf.adjust || {}); o.occasions = [...copyOf.occasions]; }

  paintTitle(); paintMode(); paintSlots(); paintFoot();
  mount(root,
    h('header', { class: 'bar' },
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Back', onclick: () => goBack('#/outfits') }, icon('back', 22)),
      titleEl,
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Share picture', onclick: share }, icon('share', 22)),
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'More actions', onclick: moreMenu }, icon('more', 22))),
    existing && existing.wears ? h('p', { class: 'muted small' }, `Worn ${plural(existing.wears, 'time')}${existing.lastWorn ? ' · last ' + relDays(existing.lastWorn) : ''}`) : null,
    modeSeg, stage, below, slotsBox, foot);
  draw();
}

// ---------- flat lay: every piece side by side ----------
const FLAT_W = 800, FLAT_H = 1000;
async function pieceImage(item) {
  const id = item.fit?.cutoutId || item.photoIds[0];
  if (!id) return null;
  if (item.fit?.cutoutId) { try { return { img: await loadImage(id), cut: true }; } catch { /* fall back to the photo */ } }
  const u = await (item.photoIds[0] ? thumbUrl(item.photoIds[0]) : null);
  if (!u) return null;
  const im = new Image(); im.src = u;
  try { await im.decode(); } catch { return null; }
  return { img: im, cut: false };
}

async function flatLay(canvas, items, tuck, size = { W: FLAT_W, H: FLAT_H }) {
  const { W, H } = size;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  const bg = getComputedStyle(document.body).getPropertyValue('--surface-2').trim() || '#f3efe9';
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const by = Object.fromEntries(SLOTS.map(s => [s.key, []]));
  items.forEach(i => by[slotOf(i)].push(i));
  const boxes = [];
  const main = { x: 20, w: W * 0.66 - 30 };
  const side = { x: W * 0.66, w: W * 0.34 - 20 };
  const upper = by.one.length ? null : by.top[0];
  if (by.one.length) boxes.push([by.one[0], main.x, 20, main.w, H * 0.72]);
  if (upper && by.outer.length) { boxes.push([upper, main.x, 50, main.w * 0.62, H * 0.38]); boxes.push([by.outer[0], main.x + main.w * 0.4, 20, main.w * 0.6, H * 0.42]); }
  else if (upper) boxes.push([upper, main.x, 20, main.w, H * 0.4]);
  else if (by.outer.length) boxes.push([by.outer[0], by.one.length ? side.x : main.x, 20, by.one.length ? side.w : main.w, by.one.length ? H * 0.32 : H * 0.4]);
  if (by.bottom.length) boxes.push([by.bottom[0], main.x + main.w * 0.1, H * 0.43, main.w * 0.8, H * 0.38]);
  if (by.shoes.length) boxes.push([by.shoes[0], main.x + main.w * 0.15, H * 0.83, main.w * 0.7, H * 0.15]);
  const sideItems = [...by.bag, ...by.extras, ...by.inner];
  let sy = by.one.length && by.outer.length ? H * 0.35 : 20;
  const sh = sideItems.length ? Math.min(H * 0.3, (H - 20 - sy) / sideItems.length - 12) : 0;
  for (const i of sideItems) { boxes.push([i, side.x, sy, side.w, sh]); sy += sh + 12; }
  const loaded = await Promise.all(boxes.map(([i]) => pieceImage(i)));
  boxes.forEach(([i, x, y, w, hh], k) => {
    const p = loaded[k];
    if (!p) return;
    const s = Math.min(w / p.img.naturalWidth, hh / p.img.naturalHeight);
    const dw = p.img.naturalWidth * s, dh = p.img.naturalHeight * s;
    const dx = x + (w - dw) / 2, dy = y + (hh - dh) / 2;
    ctx.save();
    if (!p.cut) { ctx.beginPath(); roundRect(ctx, dx, dy, dw, dh, 16); ctx.clip(); }
    else { ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4; }
    ctx.drawImage(p.img, dx, dy, dw, dh);
    ctx.restore();
  });
  if (!items.length) {
    ctx.fillStyle = '#9a8f86'; ctx.font = '28px system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Nothing picked yet', W / 2, H / 2);
  }
}
function roundRect(ctx, x, y, w, hh, r) {
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + hh, r); ctx.arcTo(x + w, y + hh, x, y + hh, r);
  ctx.arcTo(x, y + hh, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

return { renderOutfit, flatLay };
})();

// ---- js/views/me.js ----
__m['js/views/me.js'] = (() => {
// "You, for try-on": your photo (with body points) or a dummy, plus your height and measurements.
const { state, uid, savePhoto, deletePhotos, fullUrl } = __m['js/store.js'];
const { looks, saveMe, defaultMe } = __m['js/looks.js'];
const { defaultPoints, pointsFromML, POINT_LABEL, dummy } = __m['js/body.js'];
const { processPhoto } = __m['js/images.js'];
const { askML, loadML, analyse } = __m['js/ml.js'];
const { loadImage, forgetImage } = __m['js/tryon.js'];
const { pointEditor } = __m['js/points.js'];
const { h, mount, icon, goBack, toast, fromCm, toCm, confirmDialog } = __m['js/ui.js'];

function renderMe(root) {
  const me = structuredClone(looks.me || defaultMe());
  if (!looks.me) saveMe(structuredClone(me));      // the dummy works straight away with the default height
  const unit = state.settings.unit || 'cm';
  let saveTimer;
  const save = () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => saveMe(structuredClone(me)), 300); };

  const modeSeg = h('div', { class: 'seg seg2', role: 'group', 'aria-label': 'Model' });
  const body = h('div', {});
  const paintMode = () => {
    modeSeg.replaceChildren(...[['photo', 'My photo'], ['dummy', 'Dummy']].map(([k, label]) =>
      h('button', { class: 'seg-btn' + (me.mode === k ? ' on' : ''), type: 'button', 'aria-pressed': String(me.mode === k), onclick: () => { me.mode = k; save(); paintMode(); paintBody(); } }, label)));
  };

  const num = (key, label, hint) => {
    const isHeight = key === 'heightCm';
    const shown = me[key] ? (isHeight ? me[key] : fromCm(me[key], unit)) : '';
    const input = h('input', { class: 'input', type: 'number', inputmode: 'decimal', min: '0', step: '0.5', value: shown, placeholder: isHeight ? '160' : '', 'aria-label': label });
    input.addEventListener('input', () => {
      const v = parseFloat(input.value);
      me[key] = v > 0 ? (isHeight ? v : toCm(v, unit)) : null;
      save();
      if (me.mode === 'dummy') paintBody();
      if (isHeight) feet.textContent = v > 0 ? `= ${ftIn(v)}` : '';
    });
    return h('label', { class: 'field' }, h('span', { class: 'field-label' }, label), input, hint ? h('small', { class: 'hint' }, hint) : null);
  };
  const feet = h('small', { class: 'hint' }, me.heightCm ? `= ${ftIn(me.heightCm)}` : '');

  function paintBody() {
    body.replaceChildren();
    if (me.mode === 'dummy') {
      const d = dummy(me);
      const c = h('canvas', { class: 'dummy-preview', width: d.W, height: d.H });
      d.draw(c.getContext('2d'));
      mount(body, h('p', { class: 'muted small' }, 'The dummy is shaped from your height, bust, waist and hip. Clothes are placed on it at their real size.'), c);
      return;
    }
    if (!me.photoId) {
      mount(body,
        h('div', { class: 'tips' },
          h('strong', {}, 'For a good result'),
          h('ul', {},
            h('li', {}, 'Whole body in the photo, head to feet, facing the camera.'),
            h('li', {}, 'Stand straight, arms a little away from your body.'),
            h('li', {}, 'Fitted clothes (leggings and a fitted top) and a plain wall behind you.'),
            h('li', {}, 'Phone at waist height, about 2–3 metres away (use a timer or ask someone).'))),
        photoButtons());
      return;
    }
    const holder = h('div', { class: 'me-photo' }, h('div', { class: 'spinner' }));
    mount(body, holder,
      h('p', { class: 'muted small mt8' }, 'Drag the dots: top of your head, shoulders (where the arm starts), hips (where the leg starts), ankles and the soles of your feet.'),
      h('div', { class: 'row wrap gap8 mt8' },
        h('button', { class: 'btn small primary', type: 'button', onclick: autoPoints }, icon('sparkle', 16), 'Find points automatically'),
        h('button', { class: 'btn small', type: 'button', onclick: () => { me.points = defaultPoints(); me.auto = false; save(); paintBody(); } }, icon('restore', 16), 'Reset points')),
      photoButtons(true));
    fullUrl(me.photoId).then(url => {
      if (!me.points) { me.points = defaultPoints(); save(); }
      const labels = Object.fromEntries(Object.keys(me.points).map(k => [k, POINT_LABEL[k] || k]));
      const ed = pointEditor({
        src: url, points: me.points, labels,
        pairs: [['shL', 'shR'], ['hipL', 'hipR'], ['ankL', 'ankR'], ['shL', 'hipL'], ['shR', 'hipR'], ['hipL', 'kneeL'], ['kneeL', 'ankL'], ['hipR', 'kneeR'], ['kneeR', 'ankR']],
        onChange: () => { me.auto = false; save(); },
      });
      holder.replaceChildren(ed);
    });
  }

  function photoButtons(replace) {
    const pick = capture => {
      const input = h('input', { type: 'file', accept: 'image/*', hidden: true, capture: capture ? true : null });
      input.addEventListener('change', async () => {
        const file = input.files[0];
        input.remove();
        if (!file) return;
        toast('Reading photo…', { duration: 20000 });
        try {
          const p = await processPhoto(file);
          const id = uid();
          await savePhoto(id, 'me', p.full, p.thumb);
          if (me.photoId) { await deletePhotos([me.photoId]); forgetImage(me.photoId); }
          me.photoId = id; me.points = null; me.auto = false; me.mode = 'photo';
          await saveMe(structuredClone(me));
          toast('Photo saved. Now place the points.');
          paintBody();
          if (state.settings.mlOk) autoPoints();
        } catch (e) { console.error(e); toast('Could not read this photo'); }
      });
      document.body.append(input);
      input.click();
    };
    return h('div', { class: 'row wrap gap8 mt8' },
      h('button', { class: 'btn small', type: 'button', onclick: () => pick(true) }, icon('camera', 16), replace ? 'New photo' : 'Take photo'),
      h('button', { class: 'btn small', type: 'button', onclick: () => pick(false) }, icon('image', 16), replace ? 'Choose another' : 'Choose photo'),
      replace ? h('button', { class: 'btn small', type: 'button', onclick: removePhoto }, icon('trash', 16), 'Remove') : null);
  }

  async function removePhoto() {
    if (!(await confirmDialog('Your photo is deleted from this phone. Outfits will use the dummy instead.', { title: 'Remove your photo?', ok: 'Remove', danger: true }))) return;
    await deletePhotos([me.photoId]);
    forgetImage(me.photoId);
    me.photoId = null; me.points = null; me.mode = 'dummy';
    await saveMe(structuredClone(me));
    paintMode(); paintBody();
  }

  async function autoPoints() {
    if (!(await askML())) return;
    toast('Finding your body points… (first time downloads the model)', { duration: 60000 });
    try {
      await loadML();
      const img = await loadImage(me.photoId);
      const res = await analyse(img);
      const pts = pointsFromML(res);
      if (!pts) { toast('Could not find a person in this photo. Place the points by hand.', { duration: 6000 }); return; }
      me.points = pts; me.auto = true;
      await saveMe(structuredClone(me));
      toast('Points found. Check them and drag any that are off.');
      paintBody();
    } catch (e) {
      console.error(e);
      toast('Automatic detection needs internet the first time. Place the points by hand.', { duration: 6000 });
    }
  }

  paintMode();
  paintBody();
  const u = unit === 'in' ? 'inches' : 'cm';
  mount(root,
    h('header', { class: 'bar' },
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Back', onclick: () => goBack('#/outfits') }, icon('back', 22)),
      h('div', { class: 'bar-title' }, 'You, for try-on')),
    h('p', { class: 'muted small' }, 'Outfits are shown on this. Everything stays on this phone. Changes save by themselves.'),
    h('section', { class: 'card-box' }, h('h3', {}, 'Your size'),
      h('div', { class: 'measure-grid' },
        h('div', {}, num('heightCm', 'Height (cm)'), feet),
        num('bust', `Bust (${u})`), num('waist', `Waist (${u})`), num('hip', `Hip (${u})`)),
      h('small', { class: 'hint' }, 'Bust, waist and hip are body measurements around you. They are compared with each garment’s measurements to tell you if it will fit.')),
    h('section', { class: 'card-box' }, h('h3', {}, 'Show outfits on'), modeSeg, h('div', { class: 'mt8' }, body)),
  );
}

function ftIn(cm) {
  const inch = Math.round(cm / 2.54);
  return `${Math.floor(inch / 12)}′ ${inch % 12}″`;
}

return { renderMe };
})();

// ---- js/views/fit.js ----
__m['js/views/fit.js'] = (() => {
// Prepare an item for try-on: cut the garment out of its photo, then mark where it sits on the body.
const { byId, displayName, saveItem, savePhoto, deletePhotos, uid, thumbUrl } = __m['js/store.js'];
const { slotOf } = __m['js/looks.js'];
const { askML, loadML, analyse, mlAllowed, CAT } = __m['js/ml.js'];
const { loadImage, forgetImage } = __m['js/tryon.js'];
const { pointEditor } = __m['js/points.js'];
const { h, mount, icon, goBack, navigate, toast, setLeaveGuard } = __m['js/ui.js'];

const WORK_MAX = 1000;     // editing resolution (longest side)
const OUT_MAX = 1400;      // saved cut-out (longest side)

function renderFit(root, id) {
  const item = byId(id);
  if (!item || !item.photoIds.length) {
    mount(root, h('div', { class: 'empty' }, h('h2', {}, item ? 'Add a photo first' : 'Item not found'),
      item ? h('button', { class: 'btn primary', type: 'button', onclick: () => navigate('#/edit/' + item.id) }, 'Add a photo') : null));
    return;
  }
  const slot = slotOf(item);
  const free = slot === 'shoes' || slot === 'bag' || slot === 'extras';
  const S = {
    srcId: item.fit?.srcId && item.photoIds.includes(item.fit.srcId) ? item.fit.srcId : item.photoIds[0],
    img: null, W: 0, H: 0, rgb: null, mask: null, hist: [], ml: null,
    tool: 'magic', size: 28, tol: 34, zoom: 1, ox: 0, oy: 0, showRemoved: true, step: 'cut', dirty: false,
  };
  setLeaveGuard(() => !S.dirty || confirm('Leave without saving the cut-out?'));

  // ---------- layout ----------
  const canvas = h('canvas', { class: 'cut-canvas' });
  const stage = h('div', { class: 'cut-stage' }, canvas);
  const ctx = canvas.getContext('2d');
  const maskCanvas = document.createElement('canvas');
  const cutCanvas = document.createElement('canvas');
  const imgCanvas = document.createElement('canvas');
  const status = h('p', { class: 'muted small cut-status' }, 'Loading photo…');
  const toolsBox = h('div', { class: 'cut-tools' });
  const sliderBox = h('div', { class: 'cut-slider' });
  const photosRow = item.photoIds.length > 1 ? h('div', { class: 'strip cut-photos' }) : null;
  const pointsBox = h('div', { class: 'cut-points', hidden: true });
  const foot = h('div', { class: 'form-foot' });

  mount(root,
    h('header', { class: 'bar' },
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Back', onclick: () => goBack('#/item/' + item.id) }, icon('back', 22)),
      h('div', { class: 'bar-title' }, 'Try-on: ' + displayName(item))),
    photosRow, stage, status, toolsBox, sliderBox, pointsBox, foot);

  if (photosRow) {
    item.photoIds.forEach(pid => {
      const im = h('img', { class: 'cut-thumb' + (pid === S.srcId ? ' on' : ''), alt: 'Use this photo' });
      thumbUrl(pid).then(u => { if (u) im.src = u; });
      photosRow.append(h('button', { class: 'cut-thumb-btn', type: 'button', onclick: () => { if (pid !== S.srcId) { S.srcId = pid; [...photosRow.querySelectorAll('img')].forEach(x => x.classList.toggle('on', x === im)); loadSource(); } } }, im));
    });
  }

  // ---------- loading ----------
  async function loadSource() {
    status.textContent = 'Loading photo…';
    S.ml = null; S.hist = [];
    S.img = await loadImage(S.srcId);
    const nw = S.img.naturalWidth, nh = S.img.naturalHeight;
    const s = Math.min(1, WORK_MAX / Math.max(nw, nh));
    S.W = Math.round(nw * s); S.H = Math.round(nh * s);
    for (const c of [canvas, maskCanvas, cutCanvas, imgCanvas]) { c.width = S.W; c.height = S.H; }
    imgCanvas.getContext('2d').drawImage(S.img, 0, 0, S.W, S.H);
    S.rgb = imgCanvas.getContext('2d').getImageData(0, 0, S.W, S.H).data;
    S.mask = new Uint8ClampedArray(S.W * S.H).fill(255);
    S.maskImg = new ImageData(S.W, S.H);
    stage.style.aspectRatio = `${S.W} / ${S.H}`;
    stage.style.width = `min(100%, ${(62 * S.W / S.H).toFixed(1)}vh)`;
    resetView();
    if (mlAllowed()) await runAuto(true);
    else { removeBackground(); status.textContent = 'Background removed where it was plain. Tap ✨ Auto to find the garment, or clean up with the tools.'; }
    S.dirty = true;
    paintTools();
  }

  // ---------- drawing ----------
  function syncMask(x0 = 0, y0 = 0, w = S.W, hh = S.H) {
    const d = S.maskImg.data, m = S.mask;
    for (let y = y0; y < y0 + hh; y++) for (let x = x0; x < x0 + w; x++) { const i = y * S.W + x; d[i * 4 + 3] = m[i]; }
    maskCanvas.getContext('2d').putImageData(S.maskImg, 0, 0, x0, y0, w, hh);
  }
  function render() {
    ctx.clearRect(0, 0, S.W, S.H);
    if (S.showRemoved) { ctx.save(); ctx.globalAlpha = 0.22; ctx.filter = 'grayscale(1)'; ctx.drawImage(imgCanvas, 0, 0); ctx.restore(); }
    const c2 = cutCanvas.getContext('2d');
    c2.globalCompositeOperation = 'source-over';
    c2.clearRect(0, 0, S.W, S.H);
    c2.drawImage(imgCanvas, 0, 0);
    c2.globalCompositeOperation = 'destination-in';
    c2.drawImage(maskCanvas, 0, 0);
    c2.globalCompositeOperation = 'source-over';
    ctx.drawImage(cutCanvas, 0, 0);
  }
  const fullRedraw = () => { syncMask(); render(); };
  const pushHist = () => { S.hist.push(S.mask.slice()); if (S.hist.length > 15) S.hist.shift(); };
  function undo() {
    const m = S.hist.pop();
    if (!m) { toast('Nothing to undo'); return; }
    S.mask = m; fullRedraw();
  }

  // ---------- automatic cut-out ----------
  async function runAuto(silent) {
    if (!silent && !(await askML())) return;
    status.textContent = 'Finding the garment… (the first time downloads the model)';
    try {
      await loadML();
      const res = S.ml || await analyse(S.img);
      S.ml = res;
      const { w, h: hh, cats } = res;
      // No person in the photo (a flat lay, a bag on a bed): the person detector can't help, remove the background instead.
      let people = 0;
      for (let k = 0; k < cats.length; k++) if (cats[k] === CAT.hair || cats[k] === CAT.skin || cats[k] === CAT.face) people++;
      if (people < cats.length * 0.004) {
        S.mask.fill(255);
        removeBackground();
        status.textContent = 'No person in this photo, so the plain background was removed. Clean up with the magic eraser or Erase.';
        return;
      }
      pushHist();
      const lm = res.lm;
      // limits so a top does not take the jeans with it, and the other way round
      let yMin = 0, yMax = 1;
      if (lm) {
        const sh = (lm[11].y + lm[12].y) / 2, hip = (lm[23].y + lm[24].y) / 2, knee = (lm[25].y + lm[26].y) / 2;
        const longTop = ['Kurti', 'Kurta', 'Tunic', 'Shirt', 'Hoodie', 'Sweatshirt'].includes(item.type) || slot === 'outer';
        if ((slot === 'top' && !longTop)) yMax = hip + 0.3 * (knee - hip);
        if (slot === 'bottom') yMin = sh + 0.45 * (hip - sh);
        if (slot === 'shoes') yMin = knee;
      }
      const fill = keep => {
        for (let y = 0; y < S.H; y++) {
          const fy = y / S.H;
          const cy = Math.min(hh - 1, Math.floor(fy * hh));
          for (let x = 0; x < S.W; x++) {
            const c = cats[cy * w + Math.min(w - 1, Math.floor(x / S.W * w))];
            S.mask[y * S.W + x] = keep.includes(c) && fy >= yMin && fy <= yMax ? 255 : 0;
          }
        }
        keepBigParts();
        return S.mask.some(v => v);
      };
      // bags and accessories are "other" (not clothes); shoes can be either
      const found = slot === 'bag' || slot === 'extras' ? fill([CAT.other]) || fill([CAT.clothes, CAT.other])
        : fill(slot === 'shoes' ? [CAT.clothes, CAT.other] : [CAT.clothes]);
      fullRedraw();
      status.textContent = found
        ? 'Garment found. Remove anything extra (bag, hands, hair) with Erase or the magic eraser.'
        : 'Could not find it here. The plain background was removed instead; clean up with the tools.';
      if (!found) { S.mask.fill(255); removeBackground(); }
    } catch (e) {
      console.error(e);
      status.textContent = 'Automatic cut-out needs internet the first time. Using background removal instead.';
      removeBackground();
    }
  }

  // Remove the plain background connected to the photo edges.
  function removeBackground() {
    const { W, H, rgb } = S;
    const counts = new Map();
    const q = i => ((rgb[i * 4] >> 4) << 8) | ((rgb[i * 4 + 1] >> 4) << 4) | (rgb[i * 4 + 2] >> 4);
    const border = [];
    for (let x = 0; x < W; x++) border.push(x, (H - 1) * W + x);
    for (let y = 0; y < H; y++) border.push(y * W, y * W + W - 1);
    border.forEach(i => counts.set(q(i), (counts.get(q(i)) || 0) + 1));
    const total = border.length;
    const top = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    const bgCols = [];
    let acc = 0;
    for (const [key, n] of top) {
      bgCols.push([((key >> 8) & 15) * 16 + 8, ((key >> 4) & 15) * 16 + 8, (key & 15) * 16 + 8]);
      acc += n;
      if (acc > total * 0.85 || bgCols.length > 12) break;
    }
    const tol2 = (S.tol + 8) ** 2;
    const isBg = i => {
      const r = rgb[i * 4], g = rgb[i * 4 + 1], b = rgb[i * 4 + 2];
      for (const c of bgCols) { const d = (r - c[0]) ** 2 + (g - c[1]) ** 2 + (b - c[2]) ** 2; if (d < tol2) return true; }
      return false;
    };
    pushHist();
    const seen = new Uint8Array(W * H);
    const stack = [];
    for (const i of border) if (!seen[i] && isBg(i)) { seen[i] = 1; stack.push(i); }
    while (stack.length) {
      const i = stack.pop();
      S.mask[i] = 0;
      const x = i % W;
      const nb = [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W];
      for (const j of nb) if (j >= 0 && j < W * H && !seen[j]) { seen[j] = 1; if (isBg(j)) stack.push(j); }
    }
    keepBigParts();
    fullRedraw();
  }

  // Drop small specks (rings, bracelets, bits of background): keep parts at least 4% the size of the biggest.
  function keepBigParts() {
    const { W, H, mask } = S;
    const label = new Int32Array(W * H);
    const sizes = [0];
    let n = 0;
    const stack = [];
    for (let s = 0; s < W * H; s++) {
      if (!mask[s] || label[s]) continue;
      n++; let size = 0;
      label[s] = n; stack.push(s);
      while (stack.length) {
        const i = stack.pop(); size++;
        const x = i % W;
        const nb = [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W];
        for (const j of nb) if (j >= 0 && j < W * H && mask[j] && !label[j]) { label[j] = n; stack.push(j); }
      }
      sizes.push(size);
    }
    const big = Math.max(0, ...sizes);
    for (let i = 0; i < W * H; i++) if (mask[i] && sizes[label[i]] < big * 0.04) mask[i] = 0;
  }

  // Tap: remove (or bring back) the connected area of similar colour.
  function magic(px, py) {
    const { W, H, rgb, mask } = S;
    const s = py * W + px;
    const on = mask[s] > 0;
    const r0 = rgb[s * 4], g0 = rgb[s * 4 + 1], b0 = rgb[s * 4 + 2];
    const tol2 = S.tol * S.tol * 3;
    pushHist();
    const seen = new Uint8Array(W * H);
    const stack = [s];
    seen[s] = 1;
    let x0 = px, x1 = px, y0 = py, y1 = py;
    while (stack.length) {
      const i = stack.pop();
      mask[i] = on ? 0 : 255;
      const x = i % W, y = (i - x) / W;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      const nb = [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W];
      for (const j of nb) {
        if (j < 0 || j >= W * H || seen[j]) continue;
        seen[j] = 1;
        if ((mask[j] > 0) !== on) continue;
        const d = (rgb[j * 4] - r0) ** 2 + (rgb[j * 4 + 1] - g0) ** 2 + (rgb[j * 4 + 2] - b0) ** 2;
        if (d <= tol2) stack.push(j);
      }
    }
    syncMask(x0, y0, x1 - x0 + 1, y1 - y0 + 1);
    render();
  }

  function brush(px, py, keep) {
    const { W, H, mask } = S;
    const r = Math.max(2, S.size / S.zoom * (S.W / stage.clientWidth));
    const x0 = Math.max(0, Math.floor(px - r)), x1 = Math.min(W - 1, Math.ceil(px + r));
    const y0 = Math.max(0, Math.floor(py - r)), y1 = Math.min(H - 1, Math.ceil(py + r));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      if ((x - px) ** 2 + (y - py) ** 2 <= r * r) mask[y * W + x] = keep ? 255 : 0;
    }
    syncMask(x0, y0, x1 - x0 + 1, y1 - y0 + 1);
    render();
  }

  // ---------- touch: one finger uses the tool, two fingers zoom and move ----------
  const ptrs = new Map();
  let gesture = null;   // { kind: 'tool'|'pinch', ... }
  const toImg = e => {
    const r = canvas.getBoundingClientRect();
    return { x: Math.floor((e.clientX - r.left) / r.width * S.W), y: Math.floor((e.clientY - r.top) / r.height * S.H) };
  };
  stage.addEventListener('pointerdown', e => {
    if (S.step !== 'cut' || !S.mask) return;
    e.preventDefault();
    try { stage.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 2) {
      if (gesture?.kind === 'tool' && gesture.painted) undo();
      const [a, b] = [...ptrs.values()];
      gesture = { kind: 'pinch', d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, zoom: S.zoom, ox: S.ox, oy: S.oy };
    } else if (ptrs.size === 1) {
      gesture = { kind: 'tool', start: e, painted: false, moved: false };
    }
  });
  stage.addEventListener('pointermove', e => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (gesture?.kind === 'pinch' && ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const z = Math.min(6, Math.max(1, gesture.zoom * d / gesture.d));
      const r = stage.getBoundingClientRect();
      const mx = (a.x + b.x) / 2 - r.left, my = (a.y + b.y) / 2 - r.top;
      const gx = gesture.mx - r.left, gy = gesture.my - r.top;
      // keep the point under the fingers in place
      S.ox = mx - (gx - gesture.ox) * (z / gesture.zoom);
      S.oy = my - (gy - gesture.oy) * (z / gesture.zoom);
      S.zoom = z;
      applyView();
    } else if (gesture?.kind === 'tool' && (S.tool === 'erase' || S.tool === 'keep')) {
      const p = toImg(e);
      if (!gesture.painted) { pushHist(); gesture.painted = true; }
      brush(p.x, p.y, S.tool === 'keep');
    } else if (gesture?.kind === 'tool') {
      const s = gesture.start;
      if (Math.hypot(e.clientX - s.clientX, e.clientY - s.clientY) > 8) gesture.moved = true;
    }
  });
  const end = e => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.delete(e.pointerId);
    if (gesture?.kind === 'tool' && ptrs.size === 0) {
      const p = toImg(e);
      if (S.tool === 'magic' && !gesture.moved && p.x >= 0 && p.y >= 0 && p.x < S.W && p.y < S.H) magic(p.x, p.y);
      if ((S.tool === 'erase' || S.tool === 'keep') && !gesture.painted && p.x >= 0 && p.y >= 0 && p.x < S.W && p.y < S.H) { pushHist(); brush(p.x, p.y, S.tool === 'keep'); }
    }
    if (ptrs.size === 0) gesture = null;
  };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);

  function applyView() {
    const r = stage.getBoundingClientRect();
    S.ox = Math.min(0, Math.max(r.width - r.width * S.zoom, S.ox));
    S.oy = Math.min(0, Math.max(r.height - r.height * S.zoom, S.oy));
    canvas.style.transform = `translate(${S.ox}px, ${S.oy}px) scale(${S.zoom})`;
  }
  function resetView() { S.zoom = 1; S.ox = 0; S.oy = 0; canvas.style.transform = ''; }

  // ---------- tools ----------
  function paintTools() {
    const t = (key, ic, label) => h('button', { class: 'chip' + (S.tool === key ? ' on' : ''), type: 'button', 'aria-pressed': String(S.tool === key), onclick: () => { S.tool = key; paintTools(); } }, icon(ic, 16), label);
    toolsBox.replaceChildren(
      h('div', { class: 'chips scroll' },
        h('button', { class: 'chip accent', type: 'button', onclick: () => runAuto(false) }, icon('sparkle', 16), 'Auto'),
        t('magic', 'sparkle', 'Magic eraser'), t('erase', 'x', 'Erase'), t('keep', 'restore', 'Bring back'),
        h('button', { class: 'chip', type: 'button', onclick: undo }, icon('undo', 16), 'Undo'),
        h('button', { class: 'chip', type: 'button', onclick: () => { removeBackground(); } }, icon('image', 16), 'Background'),
        h('button', { class: 'chip', type: 'button', onclick: () => { pushHist(); S.mask.fill(255); fullRedraw(); } }, icon('restore', 16), 'Start over'),
        h('button', { class: 'chip' + (S.showRemoved ? ' on' : ''), type: 'button', onclick: () => { S.showRemoved = !S.showRemoved; render(); paintTools(); } }, 'Show removed'),
        S.zoom > 1 ? h('button', { class: 'chip', type: 'button', onclick: () => { resetView(); paintTools(); } }, 'Fit to screen') : null));
    const isBrush = S.tool !== 'magic';
    const input = h('input', { type: 'range', min: isBrush ? 6 : 8, max: isBrush ? 80 : 90, value: isBrush ? S.size : S.tol, 'aria-label': isBrush ? 'Brush size' : 'Magic eraser strength' });
    input.addEventListener('input', () => { if (isBrush) S.size = +input.value; else S.tol = +input.value; });
    sliderBox.replaceChildren(h('span', { class: 'small muted' }, isBrush ? 'Brush size' : 'Strength'), input,
      h('span', { class: 'small muted' }, S.tool === 'magic' ? 'Tap an area to remove it (tap a removed area to bring it back)' : 'Drag with one finger. Two fingers zoom.'));
  }

  // ---------- step 2: fit points ----------
  let pts = null, kind = null, line = null;
  function defaultLine() {
    if (slot === 'bottom') return 'waist';
    if (slot === 'inner') return ['Panty', 'Thermal bottom', 'Shapewear'].includes(item.type) ? 'hips' : 'bust';
    return item.attrs?.neck === 'Strapless' ? 'bust' : 'shoulders';
  }
  function bbox() {
    const { W, H, mask } = S;
    let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (mask[y * W + x] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    return x1 < 0 ? null : { x0, y0, x1, y1 };
  }
  // Left and right edge of the cut-out on a row (median of a few rows, so specks don't count).
  function rowExtent(y) {
    const xs0 = [], xs1 = [];
    for (let r = Math.max(0, y); r < Math.min(S.H, y + 5); r++) {
      let a = -1, b = -1;
      for (let x = 0; x < S.W; x++) if (S.mask[r * S.W + x] > 128) { if (a < 0) a = x; b = x; }
      if (a >= 0) { xs0.push(a); xs1.push(b); }
    }
    if (!xs0.length) return null;
    const mid = v => v.sort((p, q) => p - q)[v.length >> 1];
    return [mid(xs0), mid(xs1)];
  }
  function toPoints() {
    const bb = bbox();
    if (!bb) { toast('Nothing is left in the cut-out. Use Undo or Start over.'); return; }
    S.step = 'points';
    canvas.parentElement.hidden = true;
    status.hidden = true;
    toolsBox.hidden = true; sliderBox.hidden = true;
    if (photosRow) photosRow.hidden = true;
    if (!kind) kind = S.ml?.lm ? 'body' : 'anchors';
    paintPoints(bb);
    paintFoot();
  }
  function paintPoints(bb) {
    resetView(); render();
    const url = cutCanvas.toDataURL('image/png');
    const W = S.W, H = S.H;
    let editor;
    if (kind === 'body') {
      const lm = S.ml.lm;
      if (!pts || pts.kind !== 'body') {
        const p = k => ({ x: lm[k].x, y: lm[k].y });
        pts = { kind: 'body', v: { shL: p(11), shR: p(12), hipL: p(23), hipR: p(24), kneeL: p(25), kneeR: p(26), ankL: p(27), ankR: p(28) } };
      }
      editor = pointEditor({
        src: url, points: pts.v, min: -0.5, max: 1.5,
        labels: { shL: 'Shoulder', shR: 'Shoulder', hipL: 'Hip', hipR: 'Hip', kneeL: 'Knee', kneeR: 'Knee', ankL: 'Ankle', ankR: 'Ankle' },
        pairs: [['shL', 'shR'], ['hipL', 'hipR'], ['shL', 'hipL'], ['shR', 'hipR'], ['hipL', 'kneeL'], ['kneeL', 'ankL'], ['hipR', 'kneeR'], ['kneeR', 'ankR']],
      });
      pointsBox.replaceChildren(
        h('p', { class: 'small' }, 'The model’s body points were found. These are used to move the garment onto your body. Drag any dot that is off.'),
        editor,
        h('button', { class: 'link-btn small mt8', type: 'button', onclick: () => { kind = 'anchors'; pts = null; paintPoints(bb); } }, 'Points look wrong? Use two points instead'));
    } else {
      line = line || defaultLine();
      if (!pts || pts.kind !== 'anchors') {
        const bh = bb.y1 - bb.y0;
        const yy = Math.round(bb.y0 + bh * (line === 'shoulders' ? 0.03 : line === 'hips' ? 0.12 : 0.04));
        const ext = rowExtent(yy);
        const x0 = ext ? ext[0] : bb.x0, x1 = ext ? ext[1] : bb.x1;
        const inset = line === 'shoulders' ? 0.2 * (x1 - x0) : 0;
        pts = { kind: 'anchors', v: { a: { x: (x0 + inset) / W, y: yy / H }, b: { x: (x1 - inset) / W, y: yy / H } } };
      }
      const LINES = { shoulders: 'Shoulders', bust: 'Top edge (strapless)', waist: 'Waistband', hips: 'Hips' };
      const what = { shoulders: 'the two shoulder points (where the shoulder seams are)', bust: 'the two ends of the top edge', waist: 'the two ends of the waistband', hips: 'the two sides at the hip' }[line];
      editor = pointEditor({ src: url, points: pts.v, labels: { a: LINES[line], b: LINES[line] }, pairs: [['a', 'b']] });
      pointsBox.replaceChildren(
        h('p', { class: 'small' }, `Drag the dots onto ${what}. The garment is lined up with the same place on your body.`),
        h('div', { class: 'chips scroll mb8' }, Object.entries(LINES).map(([k, label]) =>
          h('button', { class: 'chip' + (line === k ? ' on' : ''), type: 'button', onclick: () => { line = k; pts = null; paintPoints(bb); } }, label))),
        editor,
        ...(S.ml?.lm ? [h('button', { class: 'link-btn small mt8', type: 'button', onclick: () => { kind = 'body'; pts = null; paintPoints(bb); } }, 'Use the model’s body points instead')] : []));
    }
    pointsBox.hidden = false;
  }

  function paintFoot() {
    foot.replaceChildren(
      S.step === 'cut'
        ? h('button', { class: 'btn', type: 'button', onclick: () => goBack('#/item/' + item.id) }, 'Cancel')
        : h('button', { class: 'btn', type: 'button', onclick: backToCut }, icon('back', 18), 'Cut-out'),
      S.step === 'cut' && !free
        ? h('button', { class: 'btn primary grow', type: 'button', onclick: toPoints }, 'Next: fit points')
        : h('button', { class: 'btn primary grow', type: 'button', onclick: save }, icon('check', 18), 'Save'));
  }
  function backToCut() {
    S.step = 'cut';
    canvas.parentElement.hidden = false;
    status.hidden = false;
    toolsBox.hidden = false; sliderBox.hidden = false; pointsBox.hidden = true;
    if (photosRow) photosRow.hidden = false;
    paintFoot();
  }

  // ---------- save ----------
  async function save() {
    const bb = bbox();
    if (!bb) { toast('Nothing is left in the cut-out.'); return; }
    const pad = 6;
    const bx0 = Math.max(0, bb.x0 - pad), by0 = Math.max(0, bb.y0 - pad);
    const bx1 = Math.min(S.W - 1, bb.x1 + pad), by1 = Math.min(S.H - 1, bb.y1 + pad);
    const bw = bx1 - bx0 + 1, bh = by1 - by0 + 1;
    const nw = S.img.naturalWidth, f = nw / S.W;
    const sx = bx0 * f, sy = by0 * f, sw = bw * f, sh = bh * f;
    const k = Math.min(1, OUT_MAX / Math.max(sw, sh));
    const ow = Math.max(2, Math.round(sw * k)), oh = Math.max(2, Math.round(sh * k));
    syncMask();
    const out = document.createElement('canvas');
    out.width = ow; out.height = oh;
    const o = out.getContext('2d');
    o.drawImage(S.img, sx, sy, sw, sh, 0, 0, ow, oh);
    o.globalCompositeOperation = 'destination-in';
    o.imageSmoothingEnabled = true;
    o.drawImage(maskCanvas, bx0, by0, bw, bh, 0, 0, ow, oh);
    const tk = Math.min(1, 480 / Math.max(ow, oh));
    const th = document.createElement('canvas');
    th.width = Math.max(1, Math.round(ow * tk)); th.height = Math.max(1, Math.round(oh * tk));
    th.getContext('2d').drawImage(out, 0, 0, th.width, th.height);
    const blob = c => new Promise(r => c.toBlob(r, 'image/png'));
    const [full, thumb] = await Promise.all([blob(out), blob(th)]);
    const cutoutId = uid();
    await savePhoto(cutoutId, item.id, full, thumb);

    // points relative to the saved cut-out
    const crop = { x: bx0 / S.W, y: by0 / S.H, w: bw / S.W, h: bh / S.H };
    const rel = p => ({ x: (p.x - crop.x) / crop.w, y: (p.y - crop.y) / crop.h });
    const fit = { v: 1, srcId: S.srcId, cutoutId, at: Date.now() };
    if (free) fit.kind = 'free';
    else if (kind === 'body' && pts?.kind === 'body') {
      fit.kind = 'body';
      fit.body = Object.fromEntries(Object.entries(pts.v).map(([key, p]) => [key, rel(p)]));
    } else {
      fit.kind = 'anchors';
      fit.anchors = { line: line || defaultLine(), a: rel(pts.v.a), b: rel(pts.v.b) };
    }
    const old = item.fit?.cutoutId;
    item.fit = fit;
    await saveItem(item);
    if (old) { await deletePhotos([old]); forgetImage(old); }
    S.dirty = false;
    toast('Ready for try-on');
    goBack('#/item/' + item.id);
  }

  paintFoot();
  paintTools();
  loadSource().catch(e => { console.error(e); status.textContent = 'Could not open this photo.'; });
}


return { renderFit };
})();

// ---- js/main.js ----
__m['js/main.js'] = (() => {
// App shell: loads data, routes between screens, draws the tab bar.
const { load, state } = __m['js/store.js'];
const { h, icon, navigate, canLeave } = __m['js/ui.js'];
const { renderCloset } = __m['js/views/closet.js'];
const { renderItem } = __m['js/views/item.js'];
const { renderEdit } = __m['js/views/edit.js'];
const { renderCare } = __m['js/views/care.js'];
const { renderInsights } = __m['js/views/insights.js'];
const { renderSettings } = __m['js/views/settings.js'];
const { renderOutfits } = __m['js/views/outfits.js'];
const { renderOutfit } = __m['js/views/outfit.js'];
const { renderMe } = __m['js/views/me.js'];
const { renderFit } = __m['js/views/fit.js'];
const { loadLooks } = __m['js/looks.js'];
const { getDraft } = __m['js/style.js'];

const view = document.getElementById('view');
const tabbar = document.getElementById('tabbar');

const TABS = [
  { hash: '#/', label: 'Closet', icon: 'hanger' },
  { hash: '#/outfits', label: 'Outfits', icon: 'outfit' },
  { hash: '#/add', label: 'Add', icon: 'plus', add: true },
  { hash: '#/care', label: 'Care', icon: 'washer' },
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
  const isForm = hash === '#/add' || hash.startsWith('#/edit/') || hash.startsWith('#/outfit/') || hash.startsWith('#/fit/');
  document.body.classList.toggle('no-tabs', isForm);
  document.body.classList.remove('selecting');
  // More → Private shows private items; going to any tab hides them again (and brings back the closet's own search)
  const ui = state.ui;
  if (hash === '#/private' && !ui.privateOpen) {
    ui.closetMemo = { q: ui.q, filters: ui.filters, view: ui.view };
    Object.assign(ui, { privateOpen: true, q: '', filters: {}, view: 'all', selecting: false });
    ui.selected.clear();
  } else if (ui.privateOpen && ['#/', '#/outfits', '#/care', '#/more', '#/insights'].includes(hash)) {
    Object.assign(ui, { privateOpen: false, selecting: false }, ui.closetMemo || { q: '', filters: {}, view: 'all' });
    ui.selected.clear();
  }
  if (hash === '#/' || hash === '#/private') renderCloset(screen);
  else if ((m = hash.match(/^#\/item\/(.+)$/))) renderItem(screen, decodeURIComponent(m[1]));
  else if (hash === '#/add') renderEdit(screen, null);
  else if ((m = hash.match(/^#\/edit\/(.+)$/))) renderEdit(screen, decodeURIComponent(m[1]));
  else if (hash === '#/care') renderCare(screen);
  else if (hash === '#/insights') renderInsights(screen);
  else if (hash === '#/more') renderSettings(screen);
  else if (hash === '#/outfits') renderOutfits(screen);
  else if ((m = hash.match(/^#\/outfit\/([^?]+)(?:\?(.*))?$/))) {
    const id = decodeURIComponent(m[1]), params = new URLSearchParams(m[2] || '');
    if (params.get('draft')) getDraft().then(d => renderOutfit(screen, id, params, d?.o)); else renderOutfit(screen, id, params);
  }
  else if (hash === '#/me') renderMe(screen);
  else if ((m = hash.match(/^#\/fit\/(.+)$/))) renderFit(screen, decodeURIComponent(m[1]));
  else renderCloset(screen);
  view.replaceChildren(screen);
  paintTabs(hash);
}

function paintTabs(hash) {
  const active = hash.startsWith('#/item/') ? '#/' : hash === '#/me' ? '#/outfits' : (hash === '#/insights' || hash === '#/private') ? '#/more' : hash;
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
    await loadLooks();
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
