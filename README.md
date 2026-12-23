# DRAPE — Fashion, Folded Perfectly.

## Project Overview
DRAPE is a modern E-commerce Frontend Application built with React.js and Redux Toolkit. It simulates a real-world online fashion store where users can explore curated clothing, shoes, bags, and accessories, view product details, manage a shopping cart, save favourites to a wishlist, and search/filter products.

## Features Implemented
- Home Page with hero section, category tiles, featured products, trust badges
- Product Listing Page with search, category filter, sorting, pagination
- Product Details Page with image gallery, quantity selector, Add to Cart, Wishlist
- Shopping Cart with add/remove, quantity +/-, total price & item count
- State Management using Redux Toolkit (slices, actions, reducers, selectors)
- Search & Filter functionality (name search, category, price sorting)
- Responsive Design (mobile, tablet, desktop)
- Bonus: Dark mode, LocalStorage persistent cart & wishlist, toast notifications

## Technologies Used
- React.js (Vite)
- Redux Toolkit & React-Redux
- React Router DOM
- Tailwind CSS
- Axios
- DummyJSON API
- Lucide Icons
- React Hot Toast

## Setup Instructions
1. Clone the repository:
   git clone https://github.com/shikalgarsadiya99-max/drape-store.git
2. Go into project folder:
   cd drape-store
3. Install dependencies:
   npm install
4. Run the app:
   npm run dev
5. Open http://localhost:5173 in your browser.

## Folder Structure
drape-store/
- src/components/ (Navbar, Footer, ProductCard, CartItem, Loader, EmptyState)
- src/pages/ (Home, Products, ProductDetails, Cart, Wishlist)
- src/store/ (store.js, productSlice.js, cartSlice.js, wishlistSlice.js)
- src/services/ (api.js)
- src/App.jsx
- src/main.jsx
- src/index.css