import Image from "next/image";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="bg-white">
      <div className="border-b border-[#e4e9f0]">
        <div className="mx-auto flex h-[88px] max-w-[1440px] items-center gap-2 px-4 sm:gap-8 sm:px-8 xl:px-20">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2"
            aria-label="HamroDeal home"
          >
            <Image src="/auth/brand-mark.svg" width={32} height={32} alt="" />
            <span className="whitespace-nowrap text-[20px] leading-none sm:text-[25px]">
              Hamro<span className="text-[#2563eb]">Deal</span>
            </span>
          </Link>

          <label className="hidden h-[54px] min-w-0 flex-1 items-center gap-3 rounded-lg border border-[#e4e9f0] bg-white px-4 md:flex">
            <Image src="/home/search.svg" width={20} height={20} alt="" />
            <input
              type="search"
              aria-label="Search marketplace"
              placeholder="What are you looking for?"
              className="min-w-0 flex-1 bg-transparent text-[14px] text-[#13233b] outline-none placeholder:text-[#637187]"
            />
          </label>

          <div className="hidden shrink-0 items-center gap-[6px] xl:flex">
            <Image
              src="/home/header-location.svg"
              width={18}
              height={18}
              alt=""
            />
            <span className="text-[14px] font-medium">Kathmandu</span>
            <Image
              src="/home/chevron-down.svg"
              width={14}
              height={14}
              alt=""
            />
          </div>

          <nav
            className="ml-auto flex shrink-0 items-center gap-2 md:ml-0 md:gap-[10px]"
            aria-label="Account navigation"
          >
            <Link
              href="/login"
              className="rounded-lg px-2 py-2 text-[13px] font-semibold text-[#2563eb] sm:px-[14px]"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="hidden h-[38px] items-center rounded-lg border border-[#e4e9f0] px-[14px] text-[13px] font-semibold sm:flex"
            >
              Register
            </Link>
            <Link
              href="/register"
              className="flex h-10 w-10 items-center justify-center gap-2 rounded-lg bg-[#2563eb] text-[14px] font-semibold text-white sm:h-12 sm:w-auto sm:px-5"
            >
              <Image src="/home/plus.svg" width={18} height={18} alt="" />
              <span className="hidden sm:inline">Sell Something</span>
            </Link>
          </nav>
        </div>
      </div>

      <div className="border-b border-t border-[#e4e9f0]">
        <div className="mx-auto flex h-[58px] max-w-[1440px] items-center justify-between gap-6 overflow-x-auto px-4 sm:px-8 xl:px-20">
          <nav
            className="flex min-w-max items-center gap-8 text-[14px]"
            aria-label="Main navigation"
          >
            <Link href="/" className="text-[#2563eb]">
              Home
            </Link>
            <Link href="#listings" className="text-[#637187]">
              Marketplace
            </Link>
            <Link href="#categories" className="text-[#637187]">
              Popular categories
            </Link>
            <Link href="#trust" className="text-[#637187]">
              How it works
            </Link>
          </nav>
          <div className="hidden shrink-0 items-center gap-[7px] text-[12px] text-[#637187] sm:flex">
            <Image
              src="/home/navigation-shield.svg"
              width={16}
              height={16}
              alt=""
            />
            <span>Local deals. Real people.</span>
          </div>
        </div>
      </div>
    </header>
  );
}
