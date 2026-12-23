import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, Truck, ShieldCheck, RefreshCw } from 'lucide-react';
import { fetchProducts } from '../store/productSlice';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

const CATS = [
  { name: "women's dresses", label: 'Dresses', img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80' },
  { name: "men's shirts", label: 'Shirts', img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80' },
  { name: "women's shoes", label: 'Shoes', img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80' },
  { name: "women's bags", label: 'Bags', img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80' },
];

export default function Home() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((s) => s.products);
  useEffect(() => { if (items.length === 0) dispatch(fetchProducts()); }, [dispatch, items.length]);

  return (
    <div>
      <section className="border-b border-brand-border/60 bg-gradient-to-br from-brand-bg via-white to-brand-border/40 dark:from-stone-950 dark:via-stone-900 dark:to-stone-950">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div>
            <span className="inline-block rounded-full border border-brand-primary/30 bg-brand-primary/10 px-4 py-1.5 text-xs font-semibold uppercase text-brand-primary">New Season · 2026</span>
            <h1 className="mt-5 font-display text-5xl font-bold leading-tight dark:text-white sm:text-6xl">
              Fashion, <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">Folded Perfectly.</span>
            </h1>
            <p className="mt-5 max-w-md text-base text-brand-muted">Curated clothing, shoes, bags and accessories.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="btn-primary">Shop Now <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/wishlist" className="btn-secondary">View Wishlist</Link>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-brand-primary/20 to-brand-accent/20 blur-3xl" />
            <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80" alt="Hero" className="relative animate-float rounded-3xl shadow-2xl" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold dark:text-white">Shop by Category</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {CATS.map((c) => (
            <Link key={c.name} to={`/products?category=${encodeURIComponent(c.name)}`} className="group relative overflow-hidden rounded-2xl">
              <img src={c.img} alt={c.label} className="h-40 w-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <span className="absolute bottom-3 left-3 text-sm font-semibold text-white">{c.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold dark:text-white">Featured Pieces</h2>
        <div className="mt-8">
          {loading ? <Loader /> : (
            <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
              {items.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}