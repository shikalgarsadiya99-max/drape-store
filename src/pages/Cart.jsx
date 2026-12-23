import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';
import { selectCartItems, selectCartTotal, selectCartCount, clearCart } from '../store/cartSlice';
import CartItem from '../components/CartItem';
import EmptyState from '../components/EmptyState';

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const count = useSelector(selectCartCount);

  if (items.length === 0) return <div className="mx-auto max-w-7xl px-4 py-16"><EmptyState icon={ShoppingBag} title="Your cart is empty" message="Add something you love." /></div>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-bold dark:text-white">Shopping Cart</h1>
      <p className="mt-1 text-sm text-brand-muted">{count} items</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">{items.map((item) => <CartItem key={item.id} item={item} />)}</div>
        <aside className="h-fit rounded-2xl border border-brand-border bg-white p-6 dark:bg-stone-900 dark:border-stone-800">
          <h2 className="font-display text-xl font-bold dark:text-white">Order Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-brand-muted">Items</span><span>{count}</span></div>
            <div className="flex justify-between"><span className="text-brand-muted">Shipping</span><span className="text-green-600">Free</span></div>
            <div className="border-t border-brand-border pt-3 flex justify-between font-bold text-lg"><span>Total</span><span className="text-brand-primary">${total.toFixed(2)}</span></div>
          </div>
          <button onClick={() => { toast.success('Order placed! 🎉'); dispatch(clearCart()); }} className="btn-primary mt-6 w-full">Checkout</button>
        </aside>
      </div>
    </div>
  );
}