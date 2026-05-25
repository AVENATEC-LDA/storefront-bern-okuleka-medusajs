export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="overflow-hidden rounded-[10px] border border-brand-line bg-white">
          <div className="aspect-square animate-pulse bg-brand-soft" />
          <div className="space-y-3 p-4">
            <div className="h-3 w-20 animate-pulse rounded bg-brand-soft" />
            <div className="h-4 w-full animate-pulse rounded bg-brand-soft" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-brand-soft" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function PageSkeleton() {
  return (
    <main className="mobile-bottom-safe">
      <section className="border-b border-brand-line bg-brand-soft py-10">
        <div className="container-shell space-y-3">
          <div className="h-3 w-28 animate-pulse rounded bg-white" />
          <div className="h-8 w-56 animate-pulse rounded bg-white" />
          <div className="h-4 max-w-xl animate-pulse rounded bg-white" />
        </div>
      </section>
      <section className="container-shell py-10">
        <ProductGridSkeleton />
      </section>
    </main>
  );
}
