// Shared catalogue. Owner: Dev A (ask before changing the shape; Dev B may add items).
const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`

// count = "N DEVICES" shown on the home departments grid (from the reference)
export const categories = [
  { slug: 'smartphones', name: 'Smartphones', count: 4, image: img('photo-1546054454-aa26e2b734c7') },
  { slug: 'laptops', name: 'Laptops', count: 2, image: img('photo-1484788984921-03950022c9ef') },
  { slug: 'headphones', name: 'Headphones', count: 5, image: img('photo-1505751171710-1f6d0ace5a85') },
  { slug: 'smartwatches', name: 'Smartwatches', count: 2, image: img('photo-1544117519-31a4b719223d') },
  { slug: 'tablets', name: 'Tablets', count: 3, image: img('photo-1623126908029-58cb08a2b272') },
  { slug: 'accessories', name: 'Accessories', count: 7, image: img('photo-1608043152269-423dbba4e7e1') },
]

// Gaming PC photo, for the PC builder page
export const pcImage = img('photo-1593640408182-31c70c8268f5')

// tags: 'editors' (Editor's picks), 'trending', 'new' (Just landed). mrp = struck-through price.
// image2 = alternate shot shown on hover (TODO(spec): real second photos of the same product)
export const products = [
  { id: 'galaxy-z-fold-6', brand: 'Samsung', name: 'Samsung Galaxy Z Fold 6', category: 'smartphones', price: 164999, mrp: 179999, rating: 4.7, reviews: 134, tags: ['trending'],
    description: 'Premium foldable with Snapdragon 8 Gen 3 and Galaxy AI',
    colors: ['Crafted Black', 'Pink', 'Silver Shadow', 'White'], storage: ['256GB', '512GB', '1TB'], stock: 2,
    details: { Display: '7.6" Dynamic AMOLED 2X (open)', Processor: 'Snapdragon 8 Gen 3', RAM: '12GB', Battery: '4400 mAh' }, image: img('photo-1610792516307-ea5acd9c3b00'), image2: img('photo-1583573636246-18cb2246697f') },
  { id: 'iphone-16', brand: 'Apple', name: 'Apple iPhone 16', category: 'smartphones', price: 79900, mrp: 89900, rating: 4.7, reviews: 456, tags: [], newArrival: true, image: img('photo-1601784551446-20c9e07cdbdb') },
  { id: 'galaxy-s25-plus', brand: 'Samsung', name: 'Samsung Galaxy S25+', category: 'smartphones', price: 99999, mrp: 109999, rating: 4.7, reviews: 213, tags: [], newArrival: true, image: img('photo-1583573636246-18cb2246697f') },
  { id: 'iphone-16-pro', brand: 'Apple', name: 'iPhone 16 Pro', category: 'smartphones', price: 119900, mrp: 129900, rating: 4.8, reviews: 1204, tags: ['editors'], image: img('photo-1574944985070-8f3ebc6b79d2'), image2: img('photo-1580910051074-3eb694886505') },
  { id: 'pixel-9', brand: 'Google', name: 'Google Pixel 9', category: 'smartphones', price: 74999, mrp: 79999, rating: 4.6, reviews: 388, tags: ['new'], image: img('photo-1567581935884-3349723552ca'), image2: img('photo-1598327105666-5b89351aff97') },
  { id: 'oneplus-13', brand: 'OnePlus', name: 'OnePlus 13', category: 'smartphones', price: 69999, mrp: 72999, rating: 4.7, reviews: 194, tags: [], newArrival: true, image: img('photo-1585060544812-6b45742d762f') },
  { id: 'galaxy-s25-ultra', brand: 'Samsung', name: 'Samsung Galaxy S25 Ultra', category: 'smartphones', price: 129999, mrp: 139999, rating: 4.8, reviews: 287, tags: [], image: img('photo-1586953208448-b95a79798f07') },
  { id: 'iphone-16-pro-max', brand: 'Apple', name: 'iPhone 16 Pro Max', category: 'smartphones', price: 134900, mrp: 144900, rating: 4.8, reviews: 1630, tags: ['spotlight'], newArrival: true, specs: ['Apple A18 Pro', '6.9" Super Retina XDR OLED, 120Hz', '8GB'], image: img('photo-1632661674596-df8be070a5c5') },

  { id: 'macbook-pro-16', brand: 'Apple', name: 'MacBook Pro 16"', category: 'laptops', price: 299900, mrp: 309900, rating: 4.9, reviews: 402, tags: ['spotlight'], specs: ['Apple M4 Max', '16.2" Liquid Retina XDR, 120Hz', '36GB'], image: img('photo-1593642632823-8f785ba67e45') },
  { id: 'macbook-air-m3', brand: 'Apple', name: 'MacBook Air 13" M3', category: 'laptops', price: 114900, mrp: 119900, rating: 4.8, reviews: 932, tags: ['new'], image: img('photo-1525547719571-a2d4ac8945e2'), image2: img('photo-1541807084-5c52b6b3adef') },
  { id: 'dell-xps-15-2025', brand: 'Dell', name: 'Dell XPS 15 (2025)', category: 'laptops', price: 189999, mrp: 209999, rating: 4.7, reviews: 112, tags: [], image: img('photo-1588872657578-7efd1f1555ed') },

  { id: 'sony-wf-1000xm5', brand: 'Sony', name: 'Sony WF-1000XM5 TWS', category: 'headphones', price: 23990, mrp: 29990, rating: 4.8, reviews: 1013, tags: ['trending'], image: img('photo-1590658268037-6bf12165a8df'), image2: img('photo-1606741965326-cb990ae01bb2') },
  { id: 'sony-wh-1000xm5', brand: 'Sony', name: 'Sony WH-1000XM5', category: 'headphones', price: 29990, mrp: 34990, rating: 4.7, reviews: 2310, tags: ['spotlight'], specs: ['30h battery', 'Adaptive ANC', 'LDAC Hi-Res'], image: img('photo-1618366712010-f4ae9c647dcb') },
  { id: 'airpods-pro-2', brand: 'Apple', name: 'AirPods Pro (2nd gen)', category: 'headphones', price: 24900, mrp: 26900, rating: 4.7, reviews: 3120, tags: ['new'], image: img('photo-1606741965326-cb990ae01bb2'), image2: img('photo-1590658268037-6bf12165a8df') },
  { id: 'marshall-major-v', brand: 'Marshall', name: 'Marshall Major V', category: 'headphones', price: 14999, mrp: 16999, rating: 4.4, reviews: 287, tags: [], image: img('photo-1600086827875-a63b01f1335c') },

  { id: 'apple-watch-s10', brand: 'Apple', name: 'Apple Watch Series 10', category: 'smartwatches', price: 45900, mrp: 49900, rating: 4.8, reviews: 940, tags: ['trending', 'spotlight'], specs: ['S10 SiP', '46mm Always-On OLED', 'ECG + SpO2'], image: img('photo-1617043786394-f977fa12eddf'), image2: img('photo-1517420879524-86d64ac2f339') },
  { id: 'bose-qc45', brand: 'Bose', name: 'Bose QuietComfort 45', category: 'headphones', price: 32990, mrp: 35900, rating: 4.6, reviews: 1192, tags: ['trending'], image: img('photo-1487215078519-e21cc028cb29'), image2: img('photo-1583394838336-acd977736f90') },
  { id: 'apple-watch-ultra-2', brand: 'Apple', name: 'Apple Watch Ultra 2', category: 'smartwatches', price: 89900, mrp: 89900, rating: 4.9, reviews: 410, tags: ['editors'], image: img('photo-1631281956016-3cdc1b2fe5fb'), image2: img('photo-1551816230-ef5deaed4a26') },

  { id: 'ipad-pro-m4', brand: 'Apple', name: 'iPad Pro 11" M4', category: 'tablets', price: 99900, mrp: 99900, rating: 4.9, reviews: 512, tags: ['editors', 'spotlight'], specs: ['Apple M4', '11" Ultra Retina XDR, 120Hz', '8GB'], image: img('photo-1585790050230-5dd28404ccb9'), image2: img('photo-1542751110-97427bbecf20') },
  { id: 'galaxy-tab-s9', brand: 'Samsung', name: 'Samsung Galaxy Tab S9', category: 'tablets', price: 72999, mrp: 83999, rating: 4.6, reviews: 356, tags: ['editors'], image: img('photo-1589739900243-4b52cd9b104e'), image2: img('photo-1527698266440-12104e498b76') },
  { id: 'ipad-air-m2', brand: 'Apple', name: 'iPad Air 11" M2', category: 'tablets', price: 59900, mrp: 59900, rating: 4.7, reviews: 620, tags: ['new'], image: img('photo-1542751110-97427bbecf20'), image2: img('photo-1585790050230-5dd28404ccb9') },

  // TODO(spec): "Sony LED" from the describer, assumed to be a Sony BRAVIA Mini LED TV
  { id: 'sony-bravia-7', brand: 'Sony', name: 'Sony BRAVIA 7 Mini LED', category: 'tv', price: 179990, mrp: 219900, rating: 4.7, reviews: 188, tags: ['spotlight'], specs: ['XR Processor', '55" 4K Mini LED, 120Hz', 'Google TV'], image: img('photo-1461151304267-38535e780c79') },

  { id: 'gan-65w', brand: 'Anker', name: 'Anker 65W GaN Charger', category: 'accessories', price: 3499, mrp: 4999, rating: 4.6, reviews: 1820, tags: [], image: img('photo-1583863788434-e58a36330cf0') },
  { id: 'magsafe-charger', brand: 'Apple', name: 'MagSafe Charger', category: 'accessories', price: 4500, mrp: 4900, rating: 4.5, reviews: 930, tags: [], image: img('photo-1615526675159-e248c3021d3f') },
  { id: 'usb-c-cable', brand: 'Belkin', name: 'Braided USB-C Cable 2m', category: 'accessories', price: 1299, mrp: 1799, rating: 4.4, reviews: 760, tags: [], image: img('photo-1591488320449-011701bb6704') },
  { id: 'keychron-k2', brand: 'Keychron', name: 'Keychron K2 Keyboard', category: 'accessories', price: 8499, mrp: 9999, rating: 4.6, reviews: 412, tags: [], image: img('photo-1625948515291-69613efd103f') },
]

export const formatPrice = (n) => '₹' + n.toLocaleString('en-IN')
export const discountPct = (p) => Math.round((1 - p.price / p.mrp) * 100)
export const byTag = (tag) => products.filter((p) => p.tags.includes(tag))
export const categoryName = (slug) => categories.find((c) => c.slug === slug)?.name ?? 'TV & audio'
export const byCategory = (slug) => products.filter((p) => p.category === slug)
// "NEW" badge + the New In listing (/shop?newArrival=true)
export const isNew = (p) => Boolean(p.newArrival) || p.tags.includes('new')
// Colour / storage choices. TODO(spec): only the Z Fold 6 has real ones; the rest use these defaults
const DEFAULT_STORAGE = { smartphones: ['128GB', '256GB', '512GB'], tablets: ['128GB', '256GB', '512GB'], laptops: ['512GB', '1TB'] }
export const optionsFor = (p) => ({ colors: p.colors ?? ['Black', 'Silver'], storage: p.storage ?? DEFAULT_STORAGE[p.category] })
export const findProduct = (id) => products.find((p) => p.id === id)
