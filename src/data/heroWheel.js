import { categories } from './products.js'

const image = (slug) => categories.find((c) => c.slug === slug).image

// One entry per wheel stop, copy exactly as described.
// headline: lines -> segments; 'sans' = bold sans, 'serif' = serif italic. Text is white; `color` tints the
// category label, the button's arrow circle, the active card border and the platform glow.
export const wheelItems = [
  {
    slug: 'smartphones', label: 'Smartphones', color: '#5e61ff', image: image('smartphones'),
    headline: [[['sans', 'Pocket-sized']], [['serif', 'flagships']]],
    desc: 'Flagship cameras, titanium frames, all-day silicon.',
  },
  {
    slug: 'laptops', label: 'Laptops', color: '#4089ff', image: image('laptops'),
    headline: [[['sans', 'Silicon that']], [['serif', 'thinks'], ['sans', ' faster']]],
    desc: 'Workstation power that still fits in a backpack.',
  },
  {
    slug: 'headphones', label: 'Headphones', color: '#ffcc4a', image: image('headphones'),
    headline: [[['sans', 'Silence,']], [['serif', 'engineered']]],
    desc: 'Quiet when you want it. Detail when you need it.',
  },
  {
    slug: 'smartwatches', label: 'Smartwatches', color: '#66ff99', image: image('smartwatches'),
    headline: [[['sans', 'Time,']], [['serif', 're-imagined']]],
    desc: 'Health sensors and notifications, on your wrist.',
  },
  {
    slug: 'tablets', label: 'Tablets', color: '#ffa6e7', image: image('tablets'),
    headline: [[['sans', 'Canvas meets']], [['serif', 'compute']]],
    desc: 'A sketchbook, a studio and a second screen',
  },
  {
    slug: 'accessories', label: 'Accessories', color: '#61dfff', image: image('accessories'),
    headline: [[['sans', 'The '], ['serif', 'details'], ['sans', ' that']], [['sans', 'matter']]],
    desc: 'Chargers, cables and everything in between',
  },
]

