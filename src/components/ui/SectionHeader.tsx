import React from "react";
import { ActionArrowLink } from "./ActionArrowLink";
import { Tr } from "@/components/providers/LocaleProvider";

export interface SectionHeaderProps {
  eyebrow?: string | null;
  title: string;
  description?: string | null;
  viewAllHref?: string | null;
  viewAllLabel?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  viewAllHref,
  viewAllLabel = "Xem tất cả",
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 ${className}`}
    >
      <div className="max-w-2xl">
        {eyebrow && (
          <span className="block font-label-md text-label-md text-secondary font-semibold uppercase tracking-wider mb-2">
            <Tr text={eyebrow} />
          </span>
        )}
        <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-primary tracking-tight">
          <Tr text={title} />
        </h2>
        {description && (
          <p className="mt-2 text-on-surface-variant font-body-md text-body-md leading-relaxed">
            <Tr text={description} />
          </p>
        )}
      </div>
      {viewAllHref && (
        <ActionArrowLink
          href={viewAllHref}
          label={viewAllLabel}
          className="self-start md:self-auto"
        />
      )}
    </div>
  );
}

export default SectionHeader;
