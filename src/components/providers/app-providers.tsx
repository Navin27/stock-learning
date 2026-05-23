"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/stores/theme-store";
import { useAuthStore } from "@/stores/auth-store";

/** Hydrates theme class + loads session for shell UI. */
export function AppProviders({ children }: { children: React.ReactNode }) {
  const applyResolved = useThemeStore((s) => s.applyResolved);
  const fetchMe = useAuthStore((s) => s.fetchMe);

  useEffect(() => {
    applyResolved();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyResolved();
    mq.addEventListener("change", onChange);
    fetchMe();
    return () => mq.removeEventListener("change", onChange);
  }, [applyResolved, fetchMe]);

  return <>{children}</>;
}
