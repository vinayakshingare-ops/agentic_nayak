"use client";

import Link, { type LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface TrackedLinkProps extends LinkProps {
  eventName: "book_call_click" | "view_services_click" | "whatsapp_click";
  className?: string;
  children: ReactNode;
}

export function TrackedLink({
  eventName,
  className,
  children,
  ...props
}: TrackedLinkProps) {
  const pathname = usePathname();

  function track() {
    try {
      const payload = JSON.stringify({
        eventName,
        pagePath: pathname || "/",
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon("/api/analytics", payload);
      } else {
        fetch("/api/analytics", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    } catch {
      // Ignore analytics errors
    }
  }

  return (
    <Link {...props} onClick={track} className={className}>
      {children}
    </Link>
  );
}
