import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingBag, Heart, Star, Minus, Plus, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist, selectWishlistItems } from '../store/wishlistSlice';
import ProductCard from '../components/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const all = useSelector((s) => s.products.items);
  const product = all.find((p) => p.id === Number(id));
  const wishlist = useSelector(selectWishlistItems);
  const wish = product && wishlist.some((i) => i.id === product.id);
  const [qty, setQty] = useState(1);
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => { setQty(1); setImgIndex(0); }, [id]);

  if (!product) return <div className="p-20 text-center"><Link to="/products" className="btn-primary">Back to Shop</Link></div>;

  const gallery = product.images?.length ? product.images : [product.thumbnail];
  const related = all.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const add = () => { for (let i = 0; i < qty; i++) dispatch(addToCart(product)); toast.success('Added to cart'); };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link to="/products" className="inline-flex items-center gap-2 text-sm text-brand-muted hover:text-brand-primary"><ArrowLeft className="h-4 w-4" /> Back</Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-3xl border border-brand-border bg-white dark:bg-stone-900 dark:border-stone-800">
            <img src={gallery[imgIndex]} alt={product.title} className="aspect-square w-full object-cover" />
          </div>
          {gallery.length > 1 && (
            <div className="mt-4 flex gap-3">
              {gallery.slice(0, 5).map((img, i) => (
                <button key={i} onClick={() => setImgIndex(i)} className={`overflow-hidden rounded-xl border-2 ${imgIndex === i ? 'border-brand-primary' : 'border-transparent'}`}>
                  <img src={img} alt="" className="h-20 w-20 object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <span className="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold uppercase text-brand-primary">{product.category}</span>
          <h1 className="mt-4 font-display text-4xl font-bold dark:text-white">{product.title}</h1>
          <div className="mt-2 flex items-center gap-2 text-sm text-brand-muted"><Star className="h-4 w-4 fill-brand-accent text-brand-accent" />{product.rating?.toFixed(1)}</div>
          <div className="mt-6 text-3xl font-bold text-brand-primary">${product.price}</div>
          <p className="mt-5 text-sm leading-relaxed text-brand-muted">{product.description}</p>
          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center gap-3 rounded-full border border-brand-border px-4 py-2">
              <button onClick={() => setQty(Math.max(1, qty - 1))}><Minus className="h-4 w-4" /></button>
              <span className="w-6 text-center font-semibold">{qty}</span>
              <button onClick={() => setQty(qty + 1)}><Plus className="h-4 w-4" /></button>
            </div>
            <button onClick={add} className="btn-primary flex-1"><ShoppingBag className="h-4 w-4" /> Add to Cart</button>
            <button onClick={() => { dispatch(toggleWishlist(product)); toast(wish ? 'Removed' : 'Wishlisted'); }} className="rounded-full border border-brand-border p-3">
              <Heart className={`h-5 w-5 ${wish ? 'fill-brand-primary text-brand-primary' : ''}`} />
            </button>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold dark:text-white">You may also like</h2>
          <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}