import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/home-data";

export function PopularCategories() {
  return (
    <section className="mx-auto mt-20 w-full max-w-[1280px]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-[26px] font-bold leading-normal text-[#13233b]">
            Popular categories
          </h2>
          <p className="text-[14px] leading-[1.5] text-[#637187]">
            Something for every need, and every next chapter.
          </p>
        </div>
        <Link
          href="#categories"
          className="flex shrink-0 items-center gap-[6px] text-[13px] font-semibold text-[#2563eb]"
        >
          View all
          <Image src="/home/arrow-right.svg" width={16} height={16} alt="" />
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.name}
            href="#listings"
            className="flex min-w-0 items-center gap-4 rounded-xl border border-[#e4e9f0] p-[18px]"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#f6f8fb]">
              <Image
                src={category.summaryIcon}
                width={24}
                height={24}
                alt=""
              />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-[6px]">
              <span className="truncate text-[15px] leading-normal text-[#13233b]">
                {category.name}
              </span>
              <span className="text-[12px] leading-normal text-[#637187]">
                {category.listingCount}
              </span>
            </span>
            <Image
              src="/home/popular-chevron-right.svg"
              width={18}
              height={18}
              alt=""
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
