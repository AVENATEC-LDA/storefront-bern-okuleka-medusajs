import Link from "next/link";
import { PackageSearch } from "lucide-react";

type EmptyCatalogStateProps = {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
};

export function EmptyCatalogState({ title, description, actionHref, actionLabel }: EmptyCatalogStateProps) {
  return (
    <div className="rounded-[10px] border border-brand-line bg-white p-8 text-center shadow-soft">
      <div className="mx-auto grid size-16 place-items-center rounded-full bg-brand-soft text-brand-pink">
        <PackageSearch size={28} />
      </div>
      <h2 className="mt-5 text-xl font-bold text-brand-ink">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-brand-muted">{description}</p>
      {actionHref && actionLabel ? (
        <Link href={actionHref} className="btn-primary mt-5 inline-flex">
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}
