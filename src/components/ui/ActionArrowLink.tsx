import React from "react";
import { LocaleLink, Tr } from "@/components/providers/LocaleProvider";

export interface ActionArrowStyleProps {
  label: string;
  icon?: "arrow_forward" | "chevron_right";
  size?: "sm" | "md";
  highlightOnGroupHover?: boolean;
  className?: string;
}

export interface ActionArrowLinkProps extends ActionArrowStyleProps {
  href: string;
}

function pillClasses(
  size: "sm" | "md",
  highlightOnGroupHover: boolean,
  className: string,
) {
  const isSm = size === "sm";
  const groupHover = highlightOnGroupHover
    ? "group-hover:border-accent group-hover:bg-accent group-hover:text-primary"
    : "";

  return `inline-flex items-center whitespace-nowrap shrink-0 rounded-full border border-accent/45 bg-surface-beige font-semibold text-primary shadow-2xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-accent hover:bg-accent hover:text-primary outline-none focus-visible:ring-2 focus-visible:ring-accent/60 ${groupHover} group/arrow ${
    isSm
      ? "gap-1.5 pl-3 pr-1 py-1 text-xs"
      : "gap-2.5 pl-4 pr-1.5 py-1.5 text-xs sm:text-sm"
  } ${className}`;
}

function PillInner({
  label,
  icon = "arrow_forward",
  size = "md",
  highlightOnGroupHover = false,
}: Omit<ActionArrowStyleProps, "className">) {
  const isSm = size === "sm";
  const circleGroupHover = highlightOnGroupHover
    ? "group-hover:bg-primary group-hover:text-accent"
    : "";
  const iconGroupHover = highlightOnGroupHover
    ? "group-hover:translate-x-0.5"
    : "";

  return (
    <>
      <span><Tr text={label} /></span>
      <span
        className={`inline-flex items-center justify-center rounded-full bg-accent/25 text-tertiary transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/arrow:bg-primary group-hover/arrow:text-accent ${circleGroupHover} ${
          isSm ? "w-5 h-5" : "w-7 h-7"
        }`}
      >
        <span
          className={`material-symbols-outlined transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/arrow:translate-x-0.5 ${iconGroupHover} ${
            isSm ? "text-[14px]" : "text-[16px]"
          }`}
        >
          {icon}
        </span>
      </span>
    </>
  );
}

/**
 * Dùng khi nút đã nằm sẵn bên trong thẻ <Link> cha (tránh lồng <a>).
 */
export function ActionArrowPill({
  label,
  icon = "arrow_forward",
  size = "md",
  highlightOnGroupHover = true,
  className = "",
}: ActionArrowStyleProps) {
  return (
    <span className={pillClasses(size, highlightOnGroupHover, className)}>
      <PillInner
        label={label}
        icon={icon}
        size={size}
        highlightOnGroupHover={highlightOnGroupHover}
      />
    </span>
  );
}

/**
 * Pill link có vòng tròn bọc mũi tên dùng chung cho header mục và footer thẻ nội dung.
 */
export function ActionArrowLink({
  href,
  label,
  icon = "arrow_forward",
  size = "md",
  highlightOnGroupHover = false,
  className = "",
}: ActionArrowLinkProps) {
  return (
    <LocaleLink
      href={href}
      className={pillClasses(size, highlightOnGroupHover, className)}
    >
      <PillInner
        label={label}
        icon={icon}
        size={size}
        highlightOnGroupHover={highlightOnGroupHover}
      />
    </LocaleLink>
  );
}

export default ActionArrowLink;
