"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Pages", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const TOP_SOCIALS = [
  { label: "Twitter", icon: "/figma/3d735d779cdec4b3.svg", w: 11, h: 9 },
  { label: "Facebook", icon: "/figma/ccc1b645a7a26fb3.svg", w: 6, h: 12 },
  { label: "Instagram", icon: "/figma/6133822382eccbf2.svg", w: 13, h: 13 },
  { label: "GitHub", icon: "/figma/2a87af2da0c272e9.svg", w: 13, h: 12 },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-[0_1px_0_rgba(44,47,36,0.06)]">
      {/* Top Info Bar */}
      <div className="bg-[#474747] text-[#F9F9F7]">
        <div className="mx-auto flex h-[45px] max-w-[1296px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5 text-xs sm:gap-6 sm:text-[15px]">
            <a
              href="tel:4148570107"
              className="flex items-center gap-2 transition hover:text-white"
            >
              <img
                src="/figma/642c6ef1f4bcabdc.svg"
                alt=""
                width={18}
                height={18}
              />
              <span>(414) 857 - 0107</span>
            </a>
            <a
              href="mailto:yummy@bistrobliss"
              className="hidden items-center gap-2 transition hover:text-white sm:flex"
            >
              <img
                src="/figma/72a5c3e9422f1fa7.svg"
                alt=""
                width={18}
                height={18}
              />
              <span>yummy@bistrobliss</span>
            </a>
          </div>

          <div className="flex items-center gap-1.5">
            {TOP_SOCIALS.map((social) => (
              <a
                key={social.label}
                href="#footer"
                aria-label={social.label}
                className="relative flex h-[27px] w-[27px] items-center justify-center rounded-full bg-[#595959] transition hover:bg-[#AD343E]"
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
      </div>

      {/* Main Navigation Row */}
      <div className="bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[84px] max-w-[1296px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <img
              src="/figma/bbc2ce078841ef1a.svg"
              alt="Bistro Bliss Logo"
              width={56}
              height={55}
              className="h-[46px] w-[47px] sm:h-[55px] sm:w-[56px]"
            />
            <span className="font-display text-[28px] font-semibold italic tracking-[-0.4px] text-[#474747] sm:text-[38px]">
              Bistro Bliss
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-2 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-[34px] px-4 py-1 text-[16px] font-medium leading-[24px] text-[#2C2F24] transition ${
                    active ? "bg-[#DBDFD0]" : "hover:bg-[#F9F9F7]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/book"
              className="hidden rounded-[118px] border-[1.5px] border-[#2C2F24] px-6 py-3 text-[16px] font-bold leading-[24px] text-[#182226] transition hover:bg-[#2C2F24] hover:text-white sm:inline-flex"
            >
              Book A Table
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DBDFD0] text-[#2C2F24] transition hover:bg-[#F9F9F7] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#DBDFD0] bg-white px-4 py-4 lg:hidden">
            <nav className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-[34px] px-4 py-2.5 text-[16px] font-medium text-[#2C2F24] ${
                      active ? "bg-[#DBDFD0]" : "hover:bg-[#F9F9F7]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/book"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-[118px] bg-[#AD343E] px-6 py-3 text-[16px] font-bold text-white sm:hidden"
              >
                Book A Table
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
