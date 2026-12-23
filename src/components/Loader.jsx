export default function Loader({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="rounded-2xl border border-brand-border bg-white overflow-hidden dark:bg-stone-900 dark:border-stone-800">
          <div className="aspect-square skeleton" />
          <div className="p-4 space-y-2">
            <div className="h-4 w-3/4 rounded skeleton" />
            <div className="h-3 w-1/2 rounded skeleton" />
          </div>
        </div>
      ))}
    </div>
  );
}