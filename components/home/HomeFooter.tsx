import Image from "next/image";
import Link from "next/link";

const footerGroups = [
  {
    title: "Discover",
    links: [
      { label: "Browse marketplace", href: "#listings" },
      { label: "Popular categories", href: "#categories" },
      { label: "Sell Something", href: "/register" },
      { label: "HamroDeal for business" },
    ],
  },
  {
    title: "HamroDeal",
    links: [
      { label: "About us" },
      { label: "How it works", href: "#trust" },
      { label: "Careers" },
      { label: "Contact us" },
    ],
  },
  {
    title: "Help & safety",
    links: [
      { label: "Help center" },
      { label: "Safety tips", href: "#trust" },
      { label: "Community guidelines" },
      { label: "Report a problem" },
    ],
  },
];

const socialLinks = [
  { name: "Facebook", icon: "/home/facebook.svg" },
  { name: "Instagram", icon: "/home/instagram.svg" },
  { name: "YouTube", icon: "/home/youtube.svg" },
  { name: "LinkedIn", icon: "/home/linkedin.svg" },
];

export function HomeFooter() {
  return (
    <footer className="mt-20 bg-[#13233b] text-white">
      <div className="mx-auto max-w-[1440px] px-4 pb-7 pt-[52px] sm:px-8 xl:px-20">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-[350px_repeat(3,minmax(0,1fr))] xl:gap-[70px]">
          <div className="flex flex-col gap-[18px]">
            <Link
              href="/"
              className="flex items-center gap-2"
              aria-label="HamroDeal home"
            >
              <Image src="/auth/brand-mark.svg" width={32} height={32} alt="" />
              <span className="text-[25px] leading-none">
                Hamro<span className="text-[#2563eb]">Deal</span>
              </span>
            </Link>
            <p className="text-[14px] leading-[1.7] text-[#b1bdce]">
              Your next great find is closer than you think. Buy, sell and
              connect across Nepal.
            </p>
            <div className="flex items-center gap-[18px]" aria-label="Social media">
              {socialLinks.map((social) => (
                <span key={social.name} title={social.name}>
                  <Image
                    src={social.icon}
                    width={18}
                    height={18}
                    alt=""
                  />
                </span>
              ))}
            </div>
          </div>

          {footerGroups.map((group) => (
            <nav
              key={group.title}
              className="flex flex-col items-start gap-4 text-[13px] leading-normal"
              aria-label={group.title}
            >
              <h2 className="text-[14px] text-white">{group.title}</h2>
              {group.links.map((link) =>
                link.href ? (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-[#b1bdce]"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <span key={link.label} className="text-[#b1bdce]">
                    {link.label}
                  </span>
                ),
              )}
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[#ffffff21] pt-6 text-[12px] leading-normal text-[#b1bdce] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 HamroDeal. Made for Nepal.</p>
          <div className="flex flex-wrap gap-6">
            <span>Privacy policy</span>
            <span>Terms of use</span>
            <span>English / नेपाली</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
