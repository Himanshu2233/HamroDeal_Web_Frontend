import Image from "next/image";
import Link from "next/link";
import { featuredListings } from "@/lib/home-data";
import { ProductCard } from "./ProductCard";

export function FeaturedProducts() {
  return (
    <section id="listings" className="mx-auto mt-10 w-full max-w-[1280px]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-[26px] font-bold leading-normal text-[#13233b]">
            Recommended products
          </h2>
          <p className="text-[14px] leading-[1.5] text-[#637187]">
            Great finds, handpicked for your everyday.
          </p>
        </div>
        <Link
          href="#listings"
          className="flex shrink-0 items-center gap-[6px] text-[13px] font-semibold text-[#2563eb]"
        >
          View all
          <Image src="/home/arrow-right.svg" width={16} height={16} alt="" />
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-[repeat(4,302px)]">
        {featuredListings.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
