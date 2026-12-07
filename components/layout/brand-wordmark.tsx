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
      width={isFooter ? 140 : 176}
      height={isFooter ? 56 : 176}
      className={cn(
        "w-auto object-contain",
        isFooter ? "mb-4 h-16" : "h-20 sm:h-24 lg:h-28",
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