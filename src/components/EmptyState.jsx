import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EmptyState({ icon: Icon = ShoppingBag, title = 'Nothing here yet', message = 'Start exploring.', ctaText = 'Browse Products', ctaLink = '/products' }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-brand-border bg-white/60 px-6 py-20 text-center dark:bg-stone-900/60 dark:border-stone-700">
      <div className="mb-5 rounded-full bg-brand-border/50 p-5 dark:bg-stone-800"><Icon className="h-10 w-10 text-brand-primary" /></div>
      <h3 className="font-display text-2xl font-bold dark:text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-brand-muted">{message}</p>
      {ctaText && <Link to={ctaLink} className="btn-primary mt-6">{ctaText}</Link>}
    </div>
  );
}