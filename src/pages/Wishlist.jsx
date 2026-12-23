import { useSelector } from 'react-redux';
import { Heart } from 'lucide-react';
import { selectWishlistItems } from '../store/wishlistSlice';
import ProductCard from '../components/ProductCard';
import EmptyState from '../components/EmptyState';

export default function Wishlist() {
  const items = useSelector(selectWishlistItems);
  if (items.length === 0) return <div className="mx-auto max-w-7xl px-4 py-16"><EmptyState icon={Heart} title="No favorites yet" message="Tap the heart on any product." /></div>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold dark:text-white">Wishlist</h1>
      <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}