import { CategoryStrip } from "@/components/home/CategoryStrip";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { HomeFooter } from "@/components/home/HomeFooter";
import { MarketplaceHero } from "@/components/home/MarketplaceHero";
import { Navbar } from "@/components/home/Navbar";
import { PopularCategories } from "@/components/home/PopularCategories";
import { TrustAndSell } from "@/components/home/TrustAndSell";

export default function Home() {
  return (
    <div className="bg-white font-sans text-[#13233b]">
      <Navbar />
      <main className="px-4 sm:px-8">
        <MarketplaceHero />
        <CategoryStrip />
        <FeaturedProducts />
        <PopularCategories />
        <TrustAndSell />
      </main>
      <HomeFooter />
    </div>
  );
}
