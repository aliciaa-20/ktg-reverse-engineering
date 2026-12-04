import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, ArrowUpDown, Filter, RotateCcw, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react'
import ProductCard from '../components/ProductCard.jsx'
import { products, categories, isNew } from '../data/products.js'

// Catalogue: the one shop page. Every category/brand/New In link lands here with a filter pre-applied
// through the query (?category=, ?brand=, ?newArrival=true). Category and brand apply instantly;
// price range and rating apply on "Apply Filters".

const SORTS = [
  { key: 'newest', label: 'Newest First' },
  { key: 'price-asc', label: 'Price: Low to High' },
  { key: 'price-desc', label: 'Price: High to Low' },
  { key: 'rating', label: 'Top Rated' },
]
const RATINGS = [4, 3, 2]
const PER_PAGE = 12

const sortedCategories = [...categories].sort((a, b) => a.name.localeCompare(b.name))
const brands = [...new Set(products.map((p) => p.brand))].sort()

function Radio({ name, checked, onChange, children }) {
  return (
    <label className={`flex cursor-pointer items-center gap-2.5 py-2 text-[13px] active:opacity-60 lg:py-1 transition-colors ${checked ? 'font-medium text-accent' : 'text-ink/70 hover:text-ink'}`}>
      <input type="radio" name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span className={`grid h-3.5 w-3.5 place-items-center rounded-full border ring-accent/40 ring-offset-1 peer-focus-visible:ring-2 ${checked ? 'border-accent' : 'border-ink/30'}`}>
        {checked && <span className="h-2 w-2 rounded-full bg-accent" />}
      </span>
      {children}
    </label>
  )
}

function Group({ title, children }) {
  return (
    <div className="mt-6">
      <p className="mb-2 font-mono text-[10px] font-semibold tracking-[0.15em] text-ink/60 uppercase">{title}</p>
      {children}
    </div>
  )
}

function Pagination({ page, pages, onChange }) {
  const step = 'flex h-10 items-center gap-1 rounded-lg border border-black/5 bg-paper px-3.5 text-sm font-medium transition-[border-color,transform] duration-100 hover:border-black/15 active:scale-95 disabled:pointer-events-none disabled:opacity-40'
  return (
    <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-2">
      <button className={step} disabled={page === 1} onClick={() => onChange(page - 1)}>
        <ChevronLeft size={15} /> Previous
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          aria-current={n === page ? 'page' : undefined}
          onClick={() => onChange(n)}
          className={`h-10 w-10 rounded-lg text-sm font-medium transition-[color,background-color,border-color,transform] duration-100 active:scale-95 ${
            n === page ? 'bg-ink text-white' : 'border border-black/5 bg-paper hover:border-black/15'
          }`}
        >
          {n}
        </button>
      ))}
      <button className={step} disabled={page === pages} onClick={() => onChange(page + 1)}>
        Next <ChevronRight size={15} />
      </button>
    </nav>
  )
}

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? 'all'
  const brand = params.get('brand') ?? 'all'
  const newOnly = params.get('newArrival') === 'true'

  // search text lives in ?q= so the navbar search can open the catalogue with it
  const query = params.get('q') ?? ''
  const [sort, setSort] = useState('newest')
  const [draft, setDraft] = useState({ min: '', max: '', rating: 0 })
  const [applied, setApplied] = useState(draft)
  const [filtersOpen, setFiltersOpen] = useState(false)

  // filters live in the query, so the page never remounts or jumps to the top when they change
  // empty = no filter; typing replaces the history entry instead of adding one per keystroke
  const setFilter = (key, value, replace = false) => {
    const next = new URLSearchParams(params)
    if (!value) next.delete(key)
    else next.set(key, value)
    setParams(next, { preventScrollReset: true, replace })
  }
  const setQuery = (q) => setFilter('q', q, true)
  const setCategory = (slug) => setFilter('category', slug === 'all' ? '' : slug)
  const setBrand = (b) => setFilter('brand', b === 'all' ? '' : b.toLowerCase())
  const reset = () => {
    const empty = { min: '', max: '', rating: 0 }
    setDraft(empty)
    setApplied(empty)
    setParams({})
  }

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    const out = products.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (brand === 'all' || p.brand.toLowerCase() === brand) &&
        (!newOnly || isNew(p)) &&
        (!q || `${p.brand} ${p.name}`.toLowerCase().includes(q)) &&
        (applied.min === '' || p.price >= Number(applied.min)) &&
        (applied.max === '' || p.price <= Number(applied.max)) &&
        p.rating >= applied.rating,
    )
    if (sort === 'price-asc') out.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') out.sort((a, b) => b.price - a.price)
    if (sort === 'rating') out.sort((a, b) => b.rating - a.rating)
    return out
  }, [category, brand, newOnly, query, applied, sort])

  // 12 per page; any change to the filters, search or sort goes back to page 1
  const [page, setPage] = useState(1)
  const filterKey = JSON.stringify([category, brand, newOnly, query, applied, sort])
  const [lastKey, setLastKey] = useState(filterKey)
  if (filterKey !== lastKey) {
    setLastKey(filterKey)
    setPage(1)
  }
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE))
  const shown = list.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const goTo = (n) => {
    setPage(n)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="-mt-16 min-h-screen bg-white px-5 pt-28 pb-24 text-ink md:px-8 md:pt-36">
      {/* full width: lines up with the navbar padding, no centred column */}
      <div>
        {/* Header */}
        <div className="flex flex-col gap-6 border-b border-black/5 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.2em] text-accent uppercase">
              <span className="h-px w-5 bg-accent" />
              {newOnly ? 'New arrivals' : 'All collections'}
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tighter md:text-5xl">Explore Catalogue</h1>
            <p className="mt-2 text-xs text-ink/60">
              Showing {shown.length} of {list.length} premium electronics
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="flex items-center gap-2 rounded-lg border border-black/5 bg-paper px-3.5 py-2.5 transition-colors focus-within:border-accent/50 sm:w-64">
              <Search size={15} className="text-ink/50" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search in catalogue..."
                aria-label="Search in catalogue"
                className="w-full bg-transparent text-sm placeholder:text-ink/45 focus:outline-none"
              />
            </label>
            <label className="relative flex items-center rounded-lg border border-black/5 bg-paper transition-colors focus-within:border-accent/50 sm:w-48">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort products"
                className="w-full cursor-pointer appearance-none bg-transparent py-2.5 pr-9 pl-3.5 text-sm font-medium focus:outline-none"
              >
                {SORTS.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.label}
                  </option>
                ))}
              </select>
              <ArrowUpDown size={14} className="pointer-events-none absolute right-3.5 text-ink/60" />
            </label>
            <button
              onClick={() => setFiltersOpen((o) => !o)}
              aria-expanded={filtersOpen}
              className="flex items-center justify-center gap-2 rounded-lg border border-black/5 bg-paper py-2.5 text-sm font-medium transition-transform duration-100 active:scale-[0.98] lg:hidden"
            >
              <SlidersHorizontal size={15} /> Filters
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-8 lg:flex-row">
          {/* Filters */}
          <aside className={`${filtersOpen ? 'block animate-[menu-down_250ms_var(--ease-smooth)_both]' : 'hidden'} shrink-0 lg:block lg:w-52`}>
            <div className="rounded-2xl border border-black/5 bg-paper p-5 lg:sticky lg:top-24">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <Filter size={15} className="text-accent" /> Filters
                </p>
                <button onClick={reset} className="flex items-center gap-1 text-[11px] font-medium text-accent hover:underline">
                  <RotateCcw size={11} /> Reset
                </button>
              </div>

              <Group title="Category">
                <Radio name="category" checked={category === 'all'} onChange={() => setCategory('all')}>All Categories</Radio>
                {sortedCategories.map((c) => (
                  <Radio key={c.slug} name="category" checked={category === c.slug} onChange={() => setCategory(c.slug)}>
                    {c.name}
                  </Radio>
                ))}
              </Group>

              <Group title="Brand">
                <div className="max-h-40 overflow-y-auto pr-1">
                  <Radio name="brand" checked={brand === 'all'} onChange={() => setBrand('all')}>All Brands</Radio>
                  {brands.map((b) => (
                    <Radio key={b} name="brand" checked={brand === b.toLowerCase()} onChange={() => setBrand(b)}>
                      {b}
                    </Radio>
                  ))}
                </div>
              </Group>

              <Group title="Price range (₹)">
                <div className="flex gap-2">
                  {['min', 'max'].map((k) => (
                    <input
                      key={k}
                      type="number"
                      inputMode="numeric"
                      min="0"
                      aria-label={k === 'min' ? 'Minimum price' : 'Maximum price'}
                      value={draft[k]}
                      onChange={(e) => setDraft((d) => ({ ...d, [k]: e.target.value }))}
                      placeholder={k === 'min' ? 'Min' : 'Max'}
                      className="w-full min-w-0 rounded-md border border-black/5 bg-black/[0.03] px-2.5 py-1.5 text-xs focus:border-accent focus:outline-none"
                    />
                  ))}
                </div>
              </Group>

              <Group title="Customer rating">
                {RATINGS.map((r) => (
                  <Radio key={r} name="rating" checked={draft.rating === r} onChange={() => setDraft((d) => ({ ...d, rating: r }))}>
                    {r} Stars &amp; Above
                  </Radio>
                ))}
              </Group>

              <button
                onClick={() => setApplied(draft)}
                className="mt-6 w-full rounded-lg bg-accent py-2.5 text-sm font-semibold text-white transition hover:brightness-110 active:scale-[0.98]"
              >
                Apply Filters
              </button>
            </div>
          </aside>

          {/* Grid */}
          <div className="min-w-0 flex-1">
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {shown.map((p) => (
                <ProductCard key={p.id} product={p} solid />
              ))}
            </div>
            {pages > 1 && <Pagination page={page} pages={pages} onChange={goTo} />}
            {list.length === 0 && (
              <div className="rounded-2xl border border-dashed border-black/10 py-24 text-center">
                <p className="font-medium">No products match these filters.</p>
                <button onClick={reset} className="mt-3 text-sm font-medium text-accent hover:underline">
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
