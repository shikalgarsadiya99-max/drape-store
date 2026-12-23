import { createSlice } from '@reduxjs/toolkit';
const load = () => { try { return JSON.parse(localStorage.getItem('drape_cart')) || []; } catch { return []; } };
const save = (i) => localStorage.setItem('drape_cart', JSON.stringify(i));

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: load() },
  reducers: {
    addToCart: (s, a) => {
      const p = a.payload;
      const ex = s.items.find((i) => i.id === p.id);
      if (ex) ex.quantity += 1;
      else s.items.push({ id: p.id, title: p.title, price: p.price, thumbnail: p.thumbnail, category: p.category, quantity: 1 });
      save(s.items);
    },
    removeFromCart: (s, a) => { s.items = s.items.filter((i) => i.id !== a.payload); save(s.items); },
    updateQuantity: (s, a) => {
      const { id, quantity } = a.payload;
      const item = s.items.find((i) => i.id === id);
      if (item) { item.quantity = quantity; if (item.quantity <= 0) s.items = s.items.filter((i) => i.id !== id); }
      save(s.items);
    },
    clearCart: (s) => { s.items = []; save(s.items); },
  },
});
export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export const selectCartItems = (s) => s.cart.items;
export const selectCartCount = (s) => s.cart.items.reduce((t, i) => t + i.quantity, 0);
export const selectCartTotal = (s) => s.cart.items.reduce((t, i) => t + i.price * i.quantity, 0);
export default cartSlice.reducer;