import { restaurant } from "@/data/restaurant";

export function AnnouncementBar() {
  return (
    <div className="bg-[var(--charcoal)] text-center text-xs tracking-wide text-[var(--cream)]/90 sm:text-sm">
      <p className="px-4 py-2.5">{restaurant.announcement}</p>
    </div>
  );
}