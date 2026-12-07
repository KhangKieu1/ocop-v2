"use client";

import React from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { CustomSelect } from "./CustomSelect";
import { useAppLocale } from "@/components/providers/LocaleProvider";
import { tr } from "@/lib/i18n";
import { formatProvinceShortName } from "@/lib/province-utils";

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterField {
  name: string;
  label: string;
  options: FilterOption[];
  clearFields?: string[];
}

export interface UrlFilterBarClientProps {
  fields: FilterField[];
  className?: string;
}

export function UrlFilterBarClient({
  fields,
  className = "",
}: UrlFilterBarClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const locale = useAppLocale();

  const handleFilterChange = (name: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(name, value);
    } else {
      params.delete(name);
    }

    const changedField = fields.find((f) => f.name === name);
    changedField?.clearFields?.forEach((targetField) => {
      params.delete(targetField);
    });

    // Always reset page to 1 on filter change
    params.delete("page");

    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  const handleReset = () => {
    router.push(pathname, { scroll: false });
  };

  const hasActiveFilters = fields.some((field) =>
    Boolean(searchParams.get(field.name)),
  );

  return (
    <div
      className={`p-3.5 sm:p-4 bg-surface-container-lowest rounded-2xl border border-surface-container shadow-xs ${className}`}
    >
      <div className="flex flex-wrap items-center gap-3">
        <div className="hidden md:flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary/75 pr-3 border-r border-surface-container shrink-0">
          <span className="material-symbols-outlined text-[18px] text-accent">
            tune
          </span>
          <span>{tr("Bộ lọc", locale)}</span>
        </div>

        {fields.map((field) => {
          const currentValue = searchParams.get(field.name) || "";

          return (
            <div key={field.name} className="flex-1 min-w-[180px] max-w-xs">
              <CustomSelect
                id={`filter-${field.name}`}
                label={tr(field.label, locale)}
                value={currentValue}
                options={field.options.map((opt) => ({
                  ...opt,
                  label: tr(
                    field.name === "province"
                      ? formatProvinceShortName(opt.label)
                      : opt.label,
                    locale,
                  ),
                }))}
                placeholder={tr("Tất cả", locale)}
                onChange={(val) => handleFilterChange(field.name, val)}
              />
            </div>
          );
        })}

        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleReset}
            className="h-10 px-3.5 rounded-xl border border-accent/50 bg-accent/10 text-primary hover:bg-accent/20 text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ml-auto cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <span className="material-symbols-outlined text-[16px] text-accent">
              restart_alt
            </span>
            <span>{tr("Xóa bộ lọc", locale)}</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default UrlFilterBarClient;
