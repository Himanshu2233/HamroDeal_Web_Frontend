import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/home-data";

export function CategoryStrip() {
  return (
    <nav
      id="categories"
      className="mx-auto mt-9 flex w-full max-w-[1280px] gap-4 overflow-x-auto"
      aria-label="Browse categories"
    >
      {categories.map((category) => (
        <Link
          key={category.name}
          href="#listings"
          className="flex min-w-[112px] flex-1 flex-col items-center gap-[10px] py-1"
        >
          <span className="flex size-16 items-center justify-center rounded-[18px] bg-[#f6f8fb]">
            <Image
              src={category.icon}
              width={28}
              height={28}
              alt=""
            />
          </span>
          <span className="whitespace-nowrap text-[13px] font-medium leading-normal text-[#13233b]">
            {category.name}
          </span>
        </Link>
      ))}
    </nav>
  );
}
