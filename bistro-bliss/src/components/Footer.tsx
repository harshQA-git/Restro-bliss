import Link from "next/link";
import { INSTAGRAM_GALLERY } from "@/data/bistro";

const FOOTER_SOCIALS = [
  { label: "Twitter", icon: "/figma/7d6c0e87a0d3cd24.svg", w: 14, h: 11 },
  { label: "Facebook", icon: "/figma/474f9c3df0252775.svg", w: 8, h: 15 },
  { label: "Instagram", icon: "/figma/ef9c81e86463c1aa.svg", w: 17, h: 17 },
  { label: "GitHub", icon: "/figma/0c1452a9c39190de.svg", w: 16, h: 16 },
];

const PAGES_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Pricing", href: "/menu" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Delivery", href: "/menu#delivery" },
];

const UTILITY_LINKS = [
  { label: "Start Here", href: "/" },
  { label: "Styleguide", href: "/about" },
  { label: "Password Protected", href: "/book" },
  { label: "404 Not Found", href: "/menu" },
  { label: "Licenses", href: "/about" },
  { label: "Changelog", href: "/blog" },
  { label: "View More", href: "/blog" },
];

export function Footer() {
  return (
    <footer id="footer" className="bg-[#474747] text-white">
      <div className="mx-auto max-w-[1296px] px-4 pb-[85px] pt-[120px] sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Col 1: Brand + Tagline + Socials */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src="/figma/5e4c6af8a9d7210d.svg"
                alt="Bistro Bliss"
                width={56}
                height={55}
              />
              <span className="font-display text-[32.67px] font-semibold italic leading-[29.3px] tracking-[-0.4px] text-white">
                Bistro Bliss
              </span>
            </Link>

            <p className="mt-[30px] max-w-[293px] text-[16px] leading-[24px] text-[#ADB29E]">
              In the new era of technology we look a in the future with certainty
              and pride to for our company and.
            </p>

            <div className="mt-[30px] flex items-center gap-[12px]">
              {FOOTER_SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href="#footer"
                  aria-label={social.label}
                  className="flex h-[35px] w-[35px] items-center justify-center rounded-full bg-[#AD343E] transition hover:bg-[#922831]"
                >
                  <img
                    src={social.icon}
                    alt=""
                    width={social.w}
                    height={social.h}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 & 3: Pages + Utility Pages */}
          <div className="grid grid-cols-2 gap-10 lg:col-span-4">
            <div>
              <h3 className="text-[16px] font-bold leading-[24px] text-white">
                Pages
              </h3>
              <ul className="mt-[40px] space-y-[20px] text-[16px] leading-[24px] text-[#DBDFD0]">
                {PAGES_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[16px] font-bold leading-[24px] text-white">
                Utility Pages
              </h3>
              <ul className="mt-[40px] space-y-[20px] text-[16px] leading-[24px] text-[#DBDFD0]">
                {UTILITY_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 4: Follow Us On Instagram */}
          <div className="lg:col-span-4">
            <h3 className="text-[16px] font-bold leading-[24px] text-white">
              Follow Us On Instagram
            </h3>
            <div className="mt-[40px] grid max-w-[403px] grid-cols-2 gap-[15px]">
              {INSTAGRAM_GALLERY.map((photo) => (
                <div
                  key={photo.src}
                  className="h-[150px] overflow-hidden rounded-[12px] sm:h-[170px]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-[100px] border-t border-[#414536] pt-[30px] text-center">
          <p className="text-[16px] leading-[24px] text-[#ADB29E]">
            Copyright &copy; 2023 Hashtag Developer. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
