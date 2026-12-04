// Shared catalogue. Owner: Dev A (ask before changing the shape; Dev B may add items).
const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`

// count = "N DEVICES" shown on the home departments grid (from the reference)
export const categories = [
  { slug: 'smartphones', name: 'Smartphones', count: 4, image: img('photo-1511707171634-5f897ff02aa9') },
  { slug: 'laptops', name: 'Laptops', count: 2, image: img('photo-1496181133206-80ce9b88a853') },
  { slug: 'headphones', name: 'Headphones', count: 5, image: img('photo-1505740420928-5e560c06d30e') },
  { slug: 'smartwatches', name: 'Smartwatches', count: 2, image: img('photo-1523275335684-37898b6baf30') },
  { slug: 'tablets', name: 'Tablets', count: 3, image: img('photo-1544244015-0df4b3ffc6b0') },
  { slug: 'accessories', name: 'Accessories', count: 7, image: img('photo-1615526675159-e248c3021d3f') },
]

// Gaming PC photo, for the PC builder page
export const pcImage = img('photo-1593640408182-31c70c8268f5')

// isNew -> New in page; discount (%) -> Offers page
export const products = [
  { id: 'nx-phone-pro', name: 'Nexora Phone Pro', category: 'smartphones', price: 89999, discount: 10, isNew: true, image: img('photo-1511707171634-5f897ff02aa9') },
  { id: 'nx-phone-lite', name: 'Nexora Phone Lite', category: 'smartphones', price: 34999, discount: 0, isNew: false, image: img('photo-1610945265064-0e34e5519bbf') },
  { id: 'nx-book-14', name: 'NexBook Air 14', category: 'laptops', price: 99999, discount: 0, isNew: true, image: img('photo-1496181133206-80ce9b88a853') },
  { id: 'nx-book-16', name: 'NexBook Pro 16', category: 'laptops', price: 189999, discount: 8, isNew: false, image: img('photo-1517336714731-489689fd1ca8') },
  { id: 'nx-studio', name: 'Studio Over-Ear', category: 'headphones', price: 24999, discount: 15, isNew: false, image: img('photo-1505740420928-5e560c06d30e') },
  { id: 'nx-studio-x', name: 'Studio X Wireless', category: 'headphones', price: 29999, discount: 0, isNew: true, image: img('photo-1546868871-7041f2a55e12') },
  { id: 'nx-watch-s', name: 'Nexora Watch S', category: 'smartwatches', price: 29999, discount: 0, isNew: true, image: img('photo-1523275335684-37898b6baf30') },
  { id: 'nx-watch-sport', name: 'Watch Sport', category: 'smartwatches', price: 19999, discount: 12, isNew: false, image: img('photo-1579586337278-3befd40fd17a') },
  { id: 'nx-tab-11', name: 'NexTab 11', category: 'tablets', price: 54999, discount: 5, isNew: false, image: img('photo-1544244015-0df4b3ffc6b0') },
  { id: 'nx-charger-65', name: '65W GaN Charger', category: 'accessories', price: 3499, discount: 20, isNew: false, image: img('photo-1583863788434-e58a36330cf0') },
  { id: 'nx-cable-c', name: 'Braided USB-C Cable', category: 'accessories', price: 999, discount: 0, isNew: true, image: img('photo-1591488320449-011701bb6704') },
  { id: 'nx-buds', name: 'NexBuds Pro', category: 'accessories', price: 12999, discount: 10, isNew: true, image: img('photo-1606220945770-b5b6c2c55bf1') },
]

export const formatPrice = (n) => '₹' + n.toLocaleString('en-IN')
export const salePrice = (p) => Math.round(p.price * (1 - p.discount / 100))
