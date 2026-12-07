import Image from "next/image";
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

  const logo = (
    <Image
      src="/images/logo.png"
      alt="Biryani Master"
      width={isFooter ? 140 : 120}
      height={isFooter ? 56 : 48}
      className={cn(
        "w-auto",
        isFooter ? "mb-4 h-10 brightness-110" : "h-9 sm:h-10",
      )}
      priority={!isFooter}
    />
  );

  if (isFooter) {
    return <div className={className}>{logo}</div>;
  }

  return (
    <Link
      href="/#home"
      onClick={onNavigate}
      className={cn("inline-flex shrink-0 items-center py-0.5", className)}
    >
      {logo}
    </Link>
  );
}