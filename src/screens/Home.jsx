import { Link } from 'react-router-dom'
import HeroWheel from '../components/HeroWheel.jsx'
import { categories } from '../data/products.js'

export default function Home() {
  return (
    <>
      <HeroWheel />

      {/* TODO(spec): sections below the hero not described yet */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-4xl font-bold tracking-tight text-dark md:text-5xl">
          Shop by <span className="font-drama italic text-accent">category.</span>
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to={`/shop/${c.slug}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-card bg-dark"
            >
              <img src={c.image} alt={c.name} className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute bottom-4 left-5 text-lg font-semibold text-white">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
