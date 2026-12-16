"use client";

import type { ReactNode } from "react";
import { useStore } from "./StoreProvider";

interface OpenProductsMenuButtonProps {
  className?: string;
  children: ReactNode;
}

export function OpenProductsMenuButton({
  className,
  children,
}: OpenProductsMenuButtonProps) {
  const { openProductMenu } = useStore();

  return (
    <button type="button" onClick={openProductMenu} className={className}>
      {children}
    </button>
  );
}

