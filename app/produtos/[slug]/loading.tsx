export default function Loading() {
  return (
    <main className="mobile-bottom-safe">
      <section className="container-shell grid gap-10 py-10 lg:grid-cols-2">
        <div className="aspect-square animate-pulse rounded-[10px] bg-brand-soft" />
        <div className="space-y-4">
          <div className="h-4 w-32 animate-pulse rounded bg-brand-soft" />
          <div className="h-9 w-3/4 animate-pulse rounded bg-brand-soft" />
          <div className="h-4 w-48 animate-pulse rounded bg-brand-soft" />
          <div className="h-8 w-40 animate-pulse rounded bg-brand-soft" />
          <div className="h-24 w-full animate-pulse rounded bg-brand-soft" />
          <div className="h-12 w-full animate-pulse rounded bg-brand-soft" />
        </div>
      </section>
    </main>
  );
}
