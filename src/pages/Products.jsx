import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { fetchProducts } from '../store/productSlice';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

const PER_PAGE = 12;

export default function Products() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((s) => s.products);
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get('search') || '');
  const [category, setCategory] = useState(params.get('category') || 'all');
  const [sort, setSort] = useState('default');
  const [page, setPage] = useState(1);

  useEffect(() => { if (items.length === 0) dispatch(fetchProducts()); }, [dispatch, items.length]);
  useEffect(() => { setSearch(params.get('search') || ''); setCategory(params.get('category') || 'all'); setPage(1); }, [params]);

  const categories = useMemo(() => ['all', ...Array.from(new Set(items.map((p) => p.category)))], [items]);

  const filtered = useMemo(() => {
    let list = [...items];
    if (search.trim()) list = list.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'all') list = list.filter((p) => p.category === category);
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    return list;
  }, [items, search, category, sort]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const updateQuery = (key, value) => {
    const next = new URLSearchParams(params);
    if (value && value !== 'all') next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold dark:text-white">Shop</h1>
      <p className="mt-1 text-sm text-brand-muted">{filtered.length} pieces found</p>

      <div className="my-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-muted" />
          <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search by name..." className="input pl-9" />
        </div>
        <div className="flex items-center gap-3">
          <SlidersHorizontal className="h-4 w-4 text-brand-muted" />
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="input w-auto">
            <option value="default">Sort: Featured</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button key={cat} onClick={() => { setCategory(cat); updateQuery('category', cat); setPage(1); }}
            className={`rounded-full px-4 py-2 text-sm font-medium ${category === cat ? 'bg-brand-primary text-white' : 'border border-brand-border bg-white dark:bg-stone-900 dark:border-stone-700 dark:text-white'}`}>
            {cat === 'all' ? 'All' : cat}
          </button>
        ))}
      </div>

      {loading && <Loader />}
      {error && <button onClick={() => dispatch(fetchProducts())} className="btn-primary">Retry</button>}
      {!loading && !error && filtered.length === 0 && <EmptyState title="No products found" message="Try a different search." />}

      {!loading && !error && filtered.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {paginated.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          {totalPages > 1 && (
            <div className="mt-12 flex justify-center gap-2">
              <button disabled={page === 1} onClick={() => setPage((p) => p - 1)} className="rounded-full border border-brand-border px-4 py-2 text-sm disabled:opacity-40">Prev</button>
              {Array.from({ length: totalPages }).map((_, i) => (
                <button key={i} onClick={() => setPage(i + 1)} className={`h-9 w-9 rounded-full text-sm font-semibold ${page === i + 1 ? 'bg-brand-primary text-white' : 'border border-brand-border'}`}>{i + 1}</button>
              ))}
              <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)} className="rounded-full border border-brand-border px-4 py-2 text-sm disabled:opacity-40">Next</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}