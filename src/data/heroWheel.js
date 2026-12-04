import { categories } from './products.js'

const image = (slug) => categories.find((c) => c.slug === slug).image

// One entry per wheel stop. `font` = the font the left-hand text switches to.
// TODO(spec): exact copy and fonts per item from the describer.
export const wheelItems = [
  {
    slug: 'smartphones', label: 'Smartphones', image: image('smartphones'),
    title: 'Power in', drama: 'your pocket.', font: 'font-drama italic',
    desc: 'Flagship cameras, all-day batteries and displays that disappear into the content.',
  },
  {
    slug: 'laptops', label: 'Laptops', image: image('laptops'),
    title: 'Built for', drama: 'deep work.', font: 'font-grotesk',
    desc: 'Thin, silent and fast enough for code, edits and everything between.',
  },
  {
    slug: 'headphones', label: 'Headphones', image: image('headphones'),
    title: 'Hear every', drama: 'detail.', font: 'font-sora',
    desc: 'Studio-grade sound with noise cancelling that shuts the world out.',
  },
  {
    slug: 'smartwatches', label: 'Smartwatches', image: image('smartwatches'),
    title: 'Time, made', drama: 'personal.', font: 'font-cormorant italic',
    desc: 'Health, fitness and notifications on a display you will want to look at.',
  },
  {
    slug: 'accessories', label: 'Chargers', image: image('accessories'),
    title: 'Never run', drama: 'out.', font: 'font-mono',
    desc: 'Fast GaN chargers and braided cables that keep everything powered.',
  },
]
