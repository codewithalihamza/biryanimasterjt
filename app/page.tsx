import { BrandIntro } from "@/components/sections/brand-intro";
import { FinalCta } from "@/components/sections/final-cta";
import { GallerySection } from "@/components/sections/gallery-section";
import { Hero } from "@/components/sections/hero";
import { LocationSection } from "@/components/sections/location-section";
import { MenuSection } from "@/components/menu/menu-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { SignatureDishes } from "@/components/sections/signature-dishes";
import { WhySection } from "@/components/sections/why-section";

export default function Home() {
  return (
    <>
      <Hero />
      <MenuSection />
      <SignatureDishes />
      <BrandIntro />
      <GallerySection />
      <ReviewsSection />
      <WhySection />
      <LocationSection />
      <FinalCta />
    </>
  );
}