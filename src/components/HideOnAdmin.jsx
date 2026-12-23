"use client";

import { usePathname } from "next/navigation";

// Keeps the public site chrome (navbar, footer) off the admin panel
export default function HideOnAdmin({ children }) {
  const pathname = usePathname();
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return null;
  return children;
}
