"use client";

import { usePathname } from "next/navigation";
import ResponsiveAppBar from "@/components/app-bar";

export function ConditionalAppBar() {
  const pathname = usePathname();
  if (pathname?.includes("/admin-panel")) {
    return null;
  }
  return <ResponsiveAppBar />;
}
