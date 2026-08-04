"use client";

import { usePathname } from "next/navigation";
import Newsletter from "./Newsletter";

const HIDDEN_PATHS = new Set([
  "/histoire",
  "/film",
  "/presse",
  "/billets",
  "/pari",
]);

export default function PageNewsletterGate() {
  const pathname = usePathname();

  if (HIDDEN_PATHS.has(pathname)) {
    return null;
  }

  return (
    <div className="flex justify-center py-16">
      <Newsletter />
    </div>
  );
}
