import axios from 'axios';
const api = axios.create({ baseURL: 'https://dummyjson.com', timeout: 15000 });

export const FASHION_CATEGORIES = [
  "women's dresses", "women's shoes", "women's bags", "women's jewellery",
  "women's watches", "men's shirts", "men's shoes", "men's watches", "tops", "sunglasses"
];

export const getProducts = async () => {
  const { data } = await api.get('/products?limit=200');
  return data.products.filter((p) => FASHION_CATEGORIES.includes(p.category));
};
export default api;