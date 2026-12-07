import Link from "next/link";
import { cn } from "@/lib/utils";

type BrandWordmarkProps = {
  variant?: "header" | "footer";
  className?: string;
  onNavigate?: () => void;
};

export function BrandWordmark({
  variant = "header",
  className,
  onNavigate,
}: BrandWordmarkProps) {
  const isFooter = variant === "footer";

  const content = (
    <>
      <span
        className={cn(
          "font-display leading-none",
          isFooter
            ? "text-2xl text-[var(--cream)] sm:text-[1.75rem]"
            : "text-xl text-[var(--spice-brown)] sm:text-2xl",
        )}
      >
        Biryani Master
      </span>
      <span
        className={cn(
          "mt-1 block text-[10px] font-semibold uppercase tracking-[0.22em]",
          isFooter ? "text-[var(--accent)]" : "text-[var(--muted)]",
        )}
      >
        Johar Town · Lahore
      </span>
    </>
  );

  if (isFooter) {
    return <div className={cn("mb-4", className)}>{content}</div>;
  }

  return (
    <Link
      href="/#home"
      onClick={onNavigate}
      className={cn("inline-flex flex-col py-0.5", className)}
    >
      {content}
    </Link>
  );
}