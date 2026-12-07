import React from "react";

export interface BrandLogoProps {
  variant?: "header" | "footer";
  className?: string;
}

export function BrandLogo({
  variant = "header",
  className = "",
}: BrandLogoProps) {
  const isFooter = variant === "footer";

  return (
    <span
      className={`inline-flex flex-col select-none leading-none max-w-full ${className}`}
    >
      {/* Hàng chữ thương hiệu chính */}
      <span className="inline-flex items-baseline gap-1 sm:gap-2 whitespace-nowrap">
        <span
          className={`font-sans font-extrabold tracking-[-0.04em] leading-none ${
            isFooter
              ? "text-[26px] sm:text-[31px] lg:text-[34px]"
              : "text-[21px] sm:text-[30px] lg:text-[34px]"
          }`}
        >
          <span className={isFooter ? "text-white" : "text-[#8B4528]"}>O</span>
          <span className={isFooter ? "text-white" : "text-[#136F41]"}>C</span>
          <span className={isFooter ? "text-white" : "text-[#165EA8]"}>O</span>
          <span className={isFooter ? "text-white" : "text-[#F5A623]"}>P</span>
        </span>
        <span
          className={`font-serif font-bold tracking-[-0.02em] leading-none ${
            isFooter
              ? "text-[25px] sm:text-[30px] lg:text-[33px] text-white"
              : "text-[20px] sm:text-[29px] lg:text-[33px] text-[#E52822]"
          }`}
        >
          Việt Nam
        </span>
      </span>

      {/* Hàng khẩu hiệu song ngữ sắc nét ở dưới */}
      <span
        className={`mt-1 flex items-center justify-between w-full whitespace-nowrap font-sans font-bold uppercase leading-tight ${
          isFooter
            ? "gap-2.5 text-[8px] sm:text-[9.5px] tracking-[0.03em]"
            : "gap-1.5 sm:gap-3 text-[7.5px] sm:text-[9.5px] tracking-[0.04em] sm:tracking-[0.03em]"
        }`}
      >
        <span
          className={`${
            isFooter ? "inline text-white/90" : "hidden sm:inline text-[#E52822]"
          }`}
        >
          ONE COMMUNE ONE PRODUCT
        </span>
        <span className={isFooter ? "text-accent" : "text-[#136F41]"}>
          MỖI XÃ MỘT SẢN PHẨM
        </span>
      </span>
    </span>
  );
}

export default BrandLogo;
