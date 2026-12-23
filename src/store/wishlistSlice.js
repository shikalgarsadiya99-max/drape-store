import { createSlice } from '@reduxjs/toolkit';
const load = () => { try { return JSON.parse(localStorage.getItem('drape_wishlist')) || []; } catch { return []; } };
const save = (i) => localStorage.setItem('drape_wishlist', JSON.stringify(i));

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { items: load() },
  reducers: {
    toggleWishlist: (s, a) => {
      const p = a.payload;
      if (s.items.find((i) => i.id === p.id)) s.items = s.items.filter((i) => i.id !== p.id);
      else s.items.push({ id: p.id, title: p.title, price: p.price, thumbnail: p.thumbnail, category: p.category });
      save(s.items);
    },
  },
});
export const { toggleWishlist } = wishlistSlice.actions;
export const selectWishlistItems = (s) => s.wishlist.items;
export default wishlistSlice.reducer;