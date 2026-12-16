import Link from "next/link";
import { PackageCheck } from "lucide-react";
import { NavbarCartButton } from "./NavbarCartButton";
import { FavoritesDrawer, NavbarFavoritesButton } from "./FavoritesMenu";
import { NavbarSearchBar } from "./NavbarSearchBar";
import { RoleSwitcher } from "./RoleSwitcher";
import { ProductsMenuDrawer, ProductsMenuTrigger } from "./ProductsMenu";

export function Navbar() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <ProductsMenuTrigger />

            <Link href="/" className="group flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#6D28D9] to-[#8B5CF6] text-white shadow-sm transition group-hover:from-[#5B21B6] group-hover:to-[#6D28D9]">
                <PackageCheck className="h-5 w-5" />
              </span>
              <div className="flex flex-col leading-tight">
                <span className="text-base font-extrabold tracking-tight text-[#1E293B]">
                  VibeMart
                </span>
                <span className="text-[11px] font-semibold tracking-wide text-[#6D28D9]">
                  Shop Your Vibe.
                </span>
              </div>
            </Link>
          </div>

          <NavbarSearchBar className="hidden flex-1 max-w-md md:block" />

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <NavbarFavoritesButton />
            <NavbarCartButton />
            <RoleSwitcher />
          </div>
        </div>

        {/* Mobile Top Search Bar */}
        <div className="border-t border-slate-100 px-4 py-2 md:hidden">
          <NavbarSearchBar />
        </div>
      </header>
      <ProductsMenuDrawer />
      <FavoritesDrawer />
    </>
  );
}
