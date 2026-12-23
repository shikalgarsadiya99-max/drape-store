import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-brand-border/60 bg-white dark:bg-stone-950 dark:border-stone-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <span className="text-2xl font-display font-bold bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">
              DRAPE
            </span>
            <p className="mt-3 text-sm text-brand-muted dark:text-stone-400">
              Fashion, Folded Perfectly. Curated clothing, shoes, bags & accessories delivered to your door.
            </p>
            <div className="mt-4 flex gap-3">
              <a href="#" className="px-3 py-1.5 rounded-full border border-brand-border text-xs font-semibold hover:bg-brand-primary hover:text-white transition">IG</a>
              <a href="#" className="px-3 py-1.5 rounded-full border border-brand-border text-xs font-semibold hover:bg-brand-primary hover:text-white transition">X</a>
              <a href="#" className="px-3 py-1.5 rounded-full border border-brand-border text-xs font-semibold hover:bg-brand-primary hover:text-white transition">FB</a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-ink dark:text-white">Shop</h4>
            <ul className="mt-4 space-y-2 text-sm text-brand-muted dark:text-stone-400">
              <li><Link to="/products" className="hover:text-brand-primary transition">All Products</Link></li>
              <li><Link to="/products?category=women's dresses" className="hover:text-brand-primary transition">Dresses</Link></li>
              <li><Link to="/products?category=men's shirts" className="hover:text-brand-primary transition">Shirts</Link></li>
              <li><Link to="/products?category=women's shoes" className="hover:text-brand-primary transition">Shoes</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-ink dark:text-white">Company</h4>
            <ul className="mt-4 space-y-2 text-sm text-brand-muted dark:text-stone-400">
              <li><a href="#" className="hover:text-brand-primary transition">About Us</a></li>
              <li><a href="#" className="hover:text-brand-primary transition">Careers</a></li>
              <li><a href="#" className="hover:text-brand-primary transition">Contact</a></li>
              <li><a href="#" className="hover:text-brand-primary transition">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-ink dark:text-white">Help</h4>
            <ul className="mt-4 space-y-2 text-sm text-brand-muted dark:text-stone-400">
              <li><a href="#" className="hover:text-brand-primary transition">Shipping Info</a></li>
              <li><a href="#" className="hover:text-brand-primary transition">Returns</a></li>
              <li><a href="#" className="hover:text-brand-primary transition">Size Guide</a></li>
              <li><a href="#" className="hover:text-brand-primary transition">FAQs</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-brand-border/60 pt-6 text-center text-xs text-brand-muted dark:text-stone-500 dark:border-stone-800">
          © {new Date().getFullYear()} DRAPE. All rights reserved. · Fashion, Folded Perfectly.
        </div>
      </div>
    </footer>
  );
}