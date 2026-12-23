import { Minus, Plus, Trash2 } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../store/cartSlice';

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  return (
    <div className="flex gap-4 rounded-2xl border border-brand-border bg-white p-4 dark:bg-stone-900 dark:border-stone-800">
      <img src={item.thumbnail} alt={item.title} className="h-24 w-24 rounded-xl object-cover" />
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h3 className="font-display text-lg font-semibold dark:text-white">{item.title}</h3>
          <p className="text-xs uppercase text-brand-muted">{item.category}</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))} className="rounded-full border border-brand-border p-1.5"><Minus className="h-3.5 w-3.5" /></button>
            <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
            <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))} className="rounded-full border border-brand-border p-1.5"><Plus className="h-3.5 w-3.5" /></button>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-bold text-brand-primary">${(item.price * item.quantity).toFixed(2)}</span>
            <button onClick={() => dispatch(removeFromCart(item.id))} className="rounded-full p-2 text-brand-muted hover:text-red-500"><Trash2 className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}