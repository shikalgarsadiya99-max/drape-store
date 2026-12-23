import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingBag, Heart, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist, selectWishlistItems } from '../store/wishlistSlice';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const wishlist = useSelector(selectWishlistItems);
  const wish = wishlist.some((i) => i.id === product.id);

  const add = (e) => { e.preventDefault(); dispatch(addToCart(product)); toast.success(`${product.title} added to cart`); };
  const wishlistToggle = (e) => { e.preventDefault(); dispatch(toggleWishlist(product)); toast(wish ? 'Removed' : 'Added to wishlist'); };

  return (
    <Link to={`/product/${product.id}`} className="card group relative flex flex-col overflow-hidden dark:bg-stone-900 dark:border-stone-800">
      <button onClick={wishlistToggle} className="absolute top-3 right-3 z-10 rounded-full bg-white/90 p-2 dark:bg-stone-800/90">
        <Heart className={`h-4 w-4 ${wish ? 'fill-brand-primary text-brand-primary' : 'dark:text-white'}`} />
      </button>
      <span className="absolute top-3 left-3 z-10 rounded-full bg-brand-primary/90 px-2.5 py-1 text-[10px] font-semibold uppercase text-white">{product.category}</span>
      <div className="aspect-square overflow-hidden bg-brand-bg dark:bg-stone-800">
        <img src={product.thumbnail} alt={product.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-1 font-display text-base font-semibold dark:text-white">{product.title}</h3>
        <div className="mt-1 flex items-center gap-1 text-xs text-brand-muted"><Star className="h-3.5 w-3.5 fill-brand-accent text-brand-accent" />{product.rating?.toFixed(1) || '4.5'}</div>
        <div className="mt-3 flex items-end justify-between">
          <p className="text-lg font-bold text-brand-primary">${product.price}</p>
          <button onClick={add} className="rounded-full bg-brand-primary p-2.5 text-white hover:bg-brand-primary/90 active:scale-90"><ShoppingBag className="h-4 w-4" /></button>
        </div>
      </div>
    </Link>
  );
}