"use client";

import { usePathname } from "next/navigation";
import { MoreWorkSection } from "../MoreWorkSection";

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideMoreWork = pathname === "/work/caidens-courage-heritage";

  return (
    <>
      {children}
      {hideMoreWork ? null : <MoreWorkSection />}
    </>
  );
}
