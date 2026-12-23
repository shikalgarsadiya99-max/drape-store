import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getProducts } from '../services/api';

export const fetchProducts = createAsyncThunk('products/fetch', async () => await getProducts());

const productSlice = createSlice({
  name: 'products',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchProducts.pending, (s) => { s.loading = true; s.error = null; })
     .addCase(fetchProducts.fulfilled, (s, a) => { s.loading = false; s.items = a.payload; })
     .addCase(fetchProducts.rejected, (s, a) => { s.loading = false; s.error = a.error.message || 'Failed'; });
  },
});
export default productSlice.reducer;