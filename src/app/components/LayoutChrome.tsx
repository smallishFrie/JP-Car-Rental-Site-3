"use client";

import { usePathname } from "next/navigation";
import type { SiteHeaderSession } from "@/types/site-header-session";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

type LayoutChromeProps = {
  children: React.ReactNode;
  headerSession: SiteHeaderSession;
};

export default function LayoutChrome({ children, headerSession }: LayoutChromeProps) {
  const pathname = usePathname();
  const isCheckout = pathname.startsWith("/checkout");
  const showChrome = !isCheckout;

  return (
    <>
      {showChrome ? <SiteHeader signedIn={headerSession.signedIn} isAdmin={headerSession.isAdmin} /> : null}
      <div className={`app-main${showChrome ? " app-main-chromed" : ""}`}>{children}</div>
      {showChrome ? <SiteFooter signedIn={headerSession.signedIn} /> : null}
    </>
  );
}
