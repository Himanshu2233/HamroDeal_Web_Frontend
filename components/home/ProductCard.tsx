"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductListing } from "@/lib/home-data";

export function ProductCard({ product }: { product: ProductListing }) {
  const [saved, setSaved] = useState(false);

  return (
    <article className="flex w-full max-w-[302px] flex-col overflow-hidden rounded-xl border border-[#e4e9f0] bg-white shadow-[0_3px_12px_#162c4b0d]">
      <div className="relative h-[190px] w-full">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="302px"
          className="object-cover"
        />
        <button
          type="button"
          onClick={() => setSaved((current) => !current)}
          aria-label={`${saved ? "Remove from" : "Save to"} favorites: ${product.title}`}
          aria-pressed={saved}
          className={`absolute right-[10px] top-[10px] flex size-[30px] items-center justify-center rounded-full bg-white ${
            saved ? "ring-2 ring-[#2563eb]" : ""
          }`}
        >
          <Image src="/home/listing-heart.svg" width={16} height={16} alt="" />
        </button>
        {product.featured && (
          <span className="absolute left-3 top-3 rounded bg-white px-2 py-[5px] text-[9px] leading-normal text-[#13233b]">
            FEATURED
          </span>
        )}
      </div>

      <div className="flex min-h-[166px] flex-col gap-[10px] p-4">
        <p className="whitespace-nowrap text-[21px] leading-normal text-[#13233b]">
          {product.price}
        </p>
        <p className="truncate text-[15px] leading-normal text-[#13233b]">
          {product.title}
        </p>
        <div className="flex w-full min-w-0 items-center gap-1">
          <Image
            src="/home/listing-location.svg"
            width={13}
            height={13}
            alt=""
          />
          <p className="truncate text-[12px] leading-normal text-[#637187]">
            {product.location}
          </p>
        </div>
        <div className="flex w-full justify-between gap-2 whitespace-nowrap text-[11px] leading-normal text-[#637187]">
          <span>{product.condition}</span>
          <span>{product.postedAt}</span>
        </div>
        <div className="flex w-full items-center gap-1 border-t border-[#e4e9f0] pt-[9px] text-[11px] font-medium leading-normal text-[#237357]">
          <Image
            src="/home/verified-badge.svg"
            width={14}
            height={14}
            alt=""
          />
          <span>Verified seller</span>
        </div>
      </div>
    </article>
  );
}
