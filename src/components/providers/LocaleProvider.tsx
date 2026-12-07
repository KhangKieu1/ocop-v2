"use client";

import React, { createContext, useContext } from "react";
import Link, { type LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import {
  type AppLocale,
  normalizeLocale,
  localizeHref,
  tr,
} from "@/lib/i18n";

const LocaleContext = createContext<AppLocale | null>(null);

export function LocaleProvider({
  locale,
  children,
}: {
  locale: AppLocale;
  children: React.ReactNode;
}) {
  return (
    <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
  );
}

export function useAppLocale(): AppLocale {
  const ctx = useContext(LocaleContext);
  const pathname = usePathname();
  if (ctx) return ctx;
  return pathname?.startsWith("/en") ? "en" : "vi";
}

export function Tr({ text }: { text: string }) {
  const locale = useAppLocale();
  return <>{tr(text, locale)}</>;
}

export interface LocaleLinkProps extends LinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  title?: string;
  target?: string;
  rel?: string;
  "aria-label"?: string;
  "aria-current"?: React.AriaAttributes["aria-current"];
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

export function LocaleLink({ href, ...props }: LocaleLinkProps) {
  const locale = useAppLocale();
  return <Link href={localizeHref(href, locale)} {...props} />;
}

export { normalizeLocale };
