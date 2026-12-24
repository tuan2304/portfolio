"use client";

import { useApp } from "./Providers";
import { site } from "@/lib/site";

export function Footer() {
  const { t } = useApp();

  return (
    <footer className="wrap footer">
      <p>{t.footer}</p>
      <p>© 2026 {site.name}</p>
    </footer>
  );
}
