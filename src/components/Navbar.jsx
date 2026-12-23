import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ShoppingBag, Heart, Search, Menu, X, Sun, Moon } from 'lucide-react';
import { selectCartCount } from '../store/cartSlice';
import { selectWishlistItems } from '../store/wishlistSlice';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [dark, setDark] = useState(document.documentElement.classList.contains('dark'));
  const nav = useNavigate();
  const count = useSelector(selectCartCount);
  const wcount = useSelector(selectWishlistItems).length;

  const toggleDark = () => { document.documentElement.classList.toggle('dark'); setDark(!dark); };
  const search = (e) => { e.preventDefault(); if (q.trim()) nav(`/products?search=${encodeURIComponent(q.trim())}`); };
  const link = ({ isActive }) => `text-sm font-medium transition ${isActive ? 'text-brand-primary' : 'hover:text-brand-primary dark:text-white'}`;

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border/60 bg-brand-bg/80 backdrop-blur-lg dark:bg-stone-950/80 dark:border-stone-800">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-2xl font-display font-bold bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">DRAPE</Link>
        <div className="hidden md:flex gap-8">
          <NavLink to="/" className={link} end>Home</NavLink>
          <NavLink to="/products" className={link}>Shop</NavLink>
          <NavLink to="/wishlist" className={link}>Wishlist</NavLink>
        </div>
        <form onSubmit={search} className="hidden lg:flex flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search dresses, shoes..." className="input pl-9" />
        </form>
        <div className="flex items-center gap-2">
          <button onClick={toggleDark} className="p-2 rounded-full hover:bg-brand-border/40">{dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}</button>
          <Link to="/wishlist" className="relative p-2 rounded-full hover:bg-brand-border/40">
            <Heart className="h-5 w-5" />
            {wcount > 0 && <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-primary text-[10px] font-bold text-white">{wcount}</span>}
          </Link>
          <Link to="/cart" className="relative p-2 rounded-full hover:bg-brand-border/40">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-primary text-[10px] font-bold text-white">{count}</span>}
          </Link>
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-full hover:bg-brand-border/40">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </nav>
      {open && (
        <div className="md:hidden border-t border-brand-border/60 bg-brand-bg px-4 py-4 space-y-3 dark:bg-stone-950">
          <NavLink to="/" onClick={() => setOpen(false)} className={link} end>Home</NavLink>
          <NavLink to="/products" onClick={() => setOpen(false)} className={link}>Shop</NavLink>
          <NavLink to="/wishlist" onClick={() => setOpen(false)} className={link}>Wishlist</NavLink>
          <NavLink to="/cart" onClick={() => setOpen(false)} className={link}>Cart</NavLink>
        </div>
      )}
    </header>
  );
}