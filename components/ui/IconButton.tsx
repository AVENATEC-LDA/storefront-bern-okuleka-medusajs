import type { ComponentType } from "react";
import type { LucideProps } from "lucide-react";

type IconButtonProps = {
  label: string;
  icon: ComponentType<LucideProps>;
  count?: number;
  onClick?: () => void;
  className?: string;
};

export function IconButton({ label, icon: Icon, count, onClick, className = "" }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`relative grid size-10 place-items-center text-brand-ink transition hover:text-brand-hover ${className}`}
    >
      <Icon size={23} strokeWidth={1.8} />
      {typeof count === "number" ? (
        <span className="absolute -right-0.5 -top-0.5 grid min-w-4 place-items-center rounded-full bg-brand-coral px-1 text-[10px] font-semibold leading-4 text-white">
          {count}
        </span>
      ) : null}
    </button>
  );
}
