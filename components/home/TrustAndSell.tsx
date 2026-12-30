import Image from "next/image";
import Link from "next/link";

const trustPrinciples = [
  {
    icon: "/home/trust-badge.svg",
    title: "Real people, verified",
    description:
      "Look for verified sellers and honest reviews to buy with confidence.",
  },
  {
    icon: "/home/trust-message.svg",
    title: "Connect before you commit",
    description:
      "Ask questions and agree on the details in our secure in-app chat.",
  },
  {
    icon: "/home/trust-shield.svg",
    title: "Trade safely, every time",
    description:
      "Meet in public, inspect your item and only pay when you’re happy.",
  },
];

export function TrustAndSell() {
  return (
    <>
      <section id="trust" className="mx-auto mt-20 w-full max-w-[1280px]">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-[26px] font-bold leading-normal text-[#13233b]">
              Good deals. Peace of mind.
            </h2>
            <p className="text-[14px] leading-[1.5] text-[#637187]">
              Your community deserves a marketplace built on trust.
            </p>
          </div>
          <Link
            href="#trust"
            className="flex shrink-0 items-center gap-[6px] text-[13px] font-semibold text-[#2563eb]"
          >
            Visit safety center
            <Image src="/home/arrow-right.svg" width={16} height={16} alt="" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {trustPrinciples.map((principle) => (
            <article
              key={principle.title}
              className="flex flex-col items-start gap-[14px] rounded-xl bg-[#f6f8fb] p-6"
            >
              <Image
                src={principle.icon}
                width={28}
                height={28}
                alt=""
              />
              <h3 className="text-[17px] leading-normal text-[#13233b]">
                {principle.title}
              </h3>
              <p className="text-[14px] leading-[1.6] text-[#637187]">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="sell"
        className="mx-auto mt-12 flex w-full max-w-[1280px] flex-col gap-6 rounded-[20px] bg-[#eff5ff] px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10"
      >
        <div className="flex flex-col gap-[10px]">
          <h2 className="text-[22px] font-bold leading-[1.2] text-[#13233b] sm:text-[28px]">
            Someone’s looking for what you no longer need.
          </h2>
          <p className="text-[14px] leading-normal text-[#637187]">
            Give it a new home. Post your first listing in just a few minutes.
          </p>
        </div>
        <Link
          href="/register"
          className="flex h-12 shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-[#2563eb] px-5 text-[14px] font-semibold text-white sm:self-auto"
        >
          <Image src="/home/plus.svg" width={18} height={18} alt="" />
          Sell Something
        </Link>
      </section>
    </>
  );
}
