import React from "react";
import type { Viewport } from "next";
import { redirect } from "next/navigation";
import { Be_Vietnam_Pro, Noto_Serif } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  HorizontalAdBanner,
  SideRailBanner,
} from "@/components/layout/PortalAdBanners";
import { DraftBanner } from "@/components/ui/DraftBanner";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { getSiteSettings } from "@/lib/data/globals";
import "../globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const beVietnamPro = Be_Vietnam_Pro({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-be-vietnam-pro",
});

const notoSerif = Noto_Serif({
  weight: ["400", "600", "700"],
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-noto-serif",
});

export default async function FrontendLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }> | { locale: string };
}) {
  const { locale } = await params;

  if (locale !== "vi") {
    redirect("/vi");
  }

  const settings = await getSiteSettings(locale);

  return (
    <html
      lang={locale}
      className={`${beVietnamPro.variable} ${notoSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/logo.webp" type="image/webp" />
        <link rel="shortcut icon" href="/logo.webp" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body
        className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col font-sans bg-surface text-on-surface antialiased"
        suppressHydrationWarning
      >
        <LocaleProvider locale={locale}>
          <DraftBanner />

          {/* Thanh thông báo đầu trang từ Cài đặt chung CMS */}
          {settings?.announcement?.enabled && settings?.announcement?.text ? (
            <div className="w-full bg-primary text-white border-b border-accent/35 px-4 py-2 text-center text-xs sm:text-sm font-medium">
              <div className="max-w-[1360px] mx-auto flex items-center justify-center gap-2 flex-wrap">
                <span className="inline-block w-2 h-2 rounded-full bg-accent shrink-0" />
                {settings.announcement.link ? (
                  <a
                    href={settings.announcement.link}
                    className="underline underline-offset-4 hover:text-accent transition-colors"
                  >
                    {settings.announcement.text}
                  </a>
                ) : (
                  <span>{settings.announcement.text}</span>
                )}
              </div>
            </div>
          ) : null}

          {/* Header trải rộng toàn trang (giống bố cục báo điện tử chuẩn) */}
          <Header />

          {/* Banner ngang phía trên (có thiết kế riêng gọn nhẹ cho Mobile) */}
          <HorizontalAdBanner
            position="top"
            slot={settings?.adBanners?.topBanner}
            enabled={settings?.adBanners?.enabled}
          />

          {/* Thân trang 3 cột: 2 Banner dọc bám sát 2 mép trái/phải, nội dung Web mở rộng tối đa ở giữa */}
          <div className="w-full xl:px-3 2xl:px-4 flex items-stretch justify-between xl:gap-3 2xl:gap-4 flex-1">
            <SideRailBanner
              side="left"
              slot={settings?.adBanners?.leftBanner}
              enabled={settings?.adBanners?.enabled}
            />

            <main className="flex-1 min-w-0 max-w-[1440px] mx-auto w-full bg-surface">
              {children}
            </main>

            <SideRailBanner
              side="right"
              slot={settings?.adBanners?.rightBanner}
              enabled={settings?.adBanners?.enabled}
            />
          </div>

          {/* Banner ngang phía dưới trước chân trang */}
          <HorizontalAdBanner
            position="bottom"
            slot={settings?.adBanners?.bottomBanner}
            enabled={settings?.adBanners?.enabled}
          />

          <Footer settings={settings} locale={locale} />
        </LocaleProvider>
      </body>
    </html>
  );
}
