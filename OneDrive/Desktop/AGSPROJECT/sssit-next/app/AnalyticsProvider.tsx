"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import ReactGA from "react-ga4";

export default function AnalyticsProvider() {
  const pathname = usePathname();

  useEffect(() => {
    ReactGA.initialize("G-EDX7QV0QMX");
  }, []);

  useEffect(() => {
    ReactGA.send({
      hitType: "pageview",
      page: pathname,
    });
  }, [pathname]);

  return null;
}