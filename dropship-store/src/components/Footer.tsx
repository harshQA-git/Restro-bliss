import Link from "next/link";
import { PackageCheck, Shield, Truck, Sparkles } from "lucide-react";
import { OpenProductsMenuButton } from "./OpenProductsMenuButton";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#6D28D9] to-[#8B5CF6] text-white">
                <PackageCheck className="h-4 w-4" />
              </span>
              <div className="flex flex-col leading-tight">
                <span className="text-base font-extrabold text-[#1E293B]">
                  VibeMart
                </span>
                <span className="text-[11px] font-semibold text-[#6D28D9]">
                  Shop Your Vibe.
                </span>
              </div>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              Curated everyday tech, desk hardware, and smart living essentials
              shipped straight from vetted partner suppliers.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1E293B]">
              Storefront
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <OpenProductsMenuButton className="hover:text-[#6D28D9]">
                  Browse Categories
                </OpenProductsMenuButton>
              </li>
              <li>
                <Link href="/" className="hover:text-[#6D28D9]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#6D28D9]">
                  Role Switcher / Mock Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1E293B]">
              Promise
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-[#6D28D9]" />
                <span>Fast Shipping &amp; Tracking</span>
              </li>
              <li className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-[#6D28D9]" />
                <span>7-Day Easy Return</span>
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#6D28D9]" />
                <span>COD Available Nationwide</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1E293B]">
              VibeMart Promise
            </h3>
            <div className="mt-3 rounded-xl border border-[#6D28D9]/15 bg-[#FAFAFC] p-3.5 text-xs text-slate-600">
              <p className="font-semibold text-[#6D28D9]">
                Shop Your Vibe.
              </p>
              <p className="mt-1 leading-relaxed">
                Cash on Delivery support, 7-day easy returns, and verified
                quality across every VibeMart drop.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; 2026 VibeMart. All rights reserved.</p>
          <p>Shop Your Vibe. &bull; Instant Browser Persistence</p>
        </div>
      </div>
    </footer>
  );
}
