import Image from "next/image";
import Link from "next/link";

const popularSearches = ["iPhone", "Scooters", "Sofas", "Laptops"];

export function MarketplaceHero() {
  return (
    <section className="mx-auto mt-9 grid w-full max-w-[1280px] grid-cols-1 overflow-hidden rounded-[20px] bg-[#f6f8fb] lg:h-[440px] lg:grid-cols-[670px_minmax(0,1fr)]">
      <div className="flex flex-col gap-5 px-6 py-8 sm:pb-10 sm:pl-11 sm:pr-9 sm:pt-[42px]">
        <div className="flex items-center gap-[7px] text-[12px] text-[#2563eb]">
          <Image
            src="/home/hero-location.svg"
            width={15}
            height={15}
            alt=""
          />
          <span>NEPAL’S LOCAL MARKETPLACE</span>
        </div>

        <h1 className="text-[36px] leading-[1.12] text-[#13233b] sm:text-[49px]">
          Great finds.
          <br />
          Closer to home.
        </h1>

        <p className="max-w-[590px] text-[16px] leading-[1.65] text-[#637187]">
          From your first phone to your next adventure. Buy and sell with real
          people in your neighborhood.
        </p>

        <div className="flex h-[54px] w-full items-center gap-3 rounded-lg border border-[#e4e9f0] bg-white py-[6px] pl-4 pr-[6px]">
          <Image src="/home/search.svg" width={20} height={20} alt="" />
          <input
            type="search"
            aria-label="Search local listings"
            placeholder="What are you looking for?"
            className="min-w-0 flex-1 bg-transparent text-[14px] text-[#13233b] outline-none placeholder:text-[#637187]"
          />
          <Link
            href="#listings"
            className="flex h-[38px] shrink-0 items-center justify-center rounded-lg bg-[#2563eb] px-[14px] text-[13px] font-semibold text-white"
          >
            Search
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-[10px] text-[11px] leading-normal">
          <span className="text-[#637187]">Popular:</span>
          {popularSearches.map((search) => (
            <Link
              key={search}
              href="#listings"
              className="font-medium text-[#13233b]"
            >
              {search}
            </Link>
          ))}
        </div>
      </div>

      <div className="relative min-h-[280px] lg:min-h-0">
        <Image
          src="/auth/local-connection.png"
          alt="Neighbors meeting to share a local marketplace"
          fill
          priority
          sizes="(min-width: 1024px) 610px, 100vw"
          className="object-cover"
        />
        <div className="absolute bottom-6 left-6 flex w-[275px] max-w-[calc(100%-48px)] items-center gap-3 rounded-xl bg-white p-4 shadow-[0_8px_24px_#14233b1f]">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#edf7f1]">
            <Image src="/home/hero-shield.svg" width={23} height={23} alt="" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-[17px] font-bold leading-normal text-[#13233b]">
              50,000+ local sellers
            </p>
            <p className="text-[11px] leading-normal text-[#637187]">
              Good deals start with trust.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
