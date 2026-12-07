"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { useAppLocale } from "@/components/providers/LocaleProvider";
import { tr } from "@/lib/i18n";

export interface CustomSelectOption {
  value: string;
  label: string;
}

export interface CustomSelectProps {
  id?: string;
  label: string;
  value: string;
  options: CustomSelectOption[];
  placeholder?: string;
  searchable?: boolean;
  searchThreshold?: number;
  onChange: (value: string) => void;
  className?: string;
}

function normalizeVietnamese(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

export function CustomSelect({
  id,
  label,
  value,
  options,
  placeholder = "Tất cả",
  searchable = true,
  searchThreshold = 8,
  onChange,
  className = "",
}: CustomSelectProps) {
  const locale = useAppLocale();
  const resolvedPlaceholder = placeholder === "Tất cả" ? tr("Tất cả", locale) : tr(placeholder, locale);
  const generatedId = useId();
  const controlId = id || `custom-select-${generatedId}`;
  const listboxId = `${controlId}-listbox`;

  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

  const cleanOptions = useMemo(() => {
    const seen = new Set<string>();
    return options.filter((opt) => {
      if (!opt.value || seen.has(opt.value)) return false;
      seen.add(opt.value);
      return true;
    });
  }, [options]);

  const showSearch = searchable && cleanOptions.length >= searchThreshold;

  const selectedOption = useMemo(
    () => (value ? cleanOptions.find((opt) => opt.value === value) || null : null),
    [cleanOptions, value],
  );

  const filteredOptions = useMemo(() => {
    if (!query.trim()) return cleanOptions;
    const normQuery = normalizeVietnamese(query);
    return cleanOptions.filter((opt) =>
      normalizeVietnamese(opt.label).includes(normQuery),
    );
  }, [cleanOptions, query]);

  // Flat list of selectable entries including the "All" option when not searching
  const visibleEntries = useMemo(() => {
    const entries: Array<CustomSelectOption & { isAll?: boolean }> = [];
    if (!query.trim()) {
      entries.push({ value: "", label: placeholder, isAll: true });
    }
    filteredOptions.forEach((opt) => entries.push(opt));
    return entries;
  }, [filteredOptions, placeholder, query]);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setQuery("");
        setHighlightedIndex(-1);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setQuery("");
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && showSearch) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [isOpen, showSearch]);

  const handleToggle = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (!next) {
        setQuery("");
        setHighlightedIndex(-1);
      } else {
        const activeIdx = visibleEntries.findIndex((e) => e.value === value);
        setHighlightedIndex(activeIdx >= 0 ? activeIdx : 0);
      }
      return next;
    });
  };

  const handleSelect = (nextValue: string) => {
    setIsOpen(false);
    setQuery("");
    setHighlightedIndex(-1);
    if (nextValue !== value) {
      onChange(nextValue);
    }
  };

  const handleTriggerKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setHighlightedIndex(0);
      } else if (visibleEntries.length > 0) {
        setHighlightedIndex((prev) => (prev + 1) % visibleEntries.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (isOpen && visibleEntries.length > 0) {
        setHighlightedIndex((prev) =>
          prev <= 0 ? visibleEntries.length - 1 : prev - 1,
        );
      }
    } else if (event.key === "Enter" && isOpen && highlightedIndex >= 0) {
      event.preventDefault();
      const target = visibleEntries[highlightedIndex];
      if (target) handleSelect(target.value);
    }
  };

  const hasSelection = Boolean(selectedOption);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        id={controlId}
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        onClick={handleToggle}
        onKeyDown={handleTriggerKeyDown}
        className={`w-full h-10 px-3.5 pr-9 rounded-xl border text-left text-sm flex items-center gap-1.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary/30 ${
          isOpen
            ? "bg-white border-primary ring-2 ring-primary/15 shadow-xs"
            : hasSelection
              ? "bg-surface-light-green/80 border-primary/40 hover:border-primary shadow-2xs"
              : "bg-white border-surface-container hover:border-primary/40 shadow-2xs"
        }`}
      >
        <span className="text-on-surface-variant text-xs sm:text-sm font-normal shrink-0">
          {label}:
        </span>
        <span
          className={`truncate text-xs sm:text-sm ${
            hasSelection
              ? "font-semibold text-primary"
              : "font-medium text-on-surface"
          }`}
        >
          {selectedOption ? tr(selectedOption.label, locale) : resolvedPlaceholder}
        </span>

        <span
          className={`material-symbols-outlined text-[19px] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen
              ? "rotate-180 text-primary"
              : hasSelection
                ? "text-primary"
                : "text-outline"
          }`}
          aria-hidden="true"
        >
          expand_more
        </span>
      </button>

      <div
        id={listboxId}
        role="listbox"
        aria-label={label}
        aria-hidden={!isOpen}
        className={`absolute left-0 top-[calc(100%+6px)] z-50 min-w-full w-max max-w-[min(340px,calc(100vw-2rem))] rounded-xl border border-surface-container bg-white shadow-xl shadow-primary/12 overflow-hidden origin-top transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen
            ? "opacity-100 visible translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 invisible -translate-y-1.5 scale-[0.985] pointer-events-none"
        }`}
      >
        {showSearch && (
          <div className="p-2 border-b border-surface-container/70 bg-surface-container-low/60">
            <div className="relative">
              <span
                className="material-symbols-outlined text-[16px] text-outline absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                ref={searchInputRef}
                type="text"
                tabIndex={isOpen ? 0 : -1}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHighlightedIndex(0);
                }}
                onKeyDown={handleTriggerKeyDown}
                placeholder={tr(`Tìm ${label.toLowerCase()}...`, locale)}
                className="w-full h-8 pl-8 pr-2.5 rounded-lg border border-surface-container bg-white text-xs text-on-surface placeholder:text-outline focus:outline-none focus:border-primary transition-colors duration-200"
              />
            </div>
          </div>
        )}

        <div className="max-h-64 overflow-y-auto p-1.5 space-y-0.5">
          {visibleEntries.length === 0 ? (
            <div className="px-3 py-4 text-center text-xs text-on-surface-variant">
              {tr("Không có kết quả phù hợp", locale)}
            </div>
          ) : (
            visibleEntries.map((entry, idx) => {
              const isSelected = entry.value === value;
              const isHighlighted = idx === highlightedIndex;

              return (
                <React.Fragment key={entry.isAll ? "__all__" : entry.value}>
                  <button
                    type="button"
                    role="option"
                    tabIndex={isOpen ? 0 : -1}
                    aria-selected={isSelected}
                    onClick={() => handleSelect(entry.value)}
                    onMouseEnter={() => setHighlightedIndex(idx)}
                    className={`w-full px-3 py-2 rounded-lg text-left text-xs sm:text-sm flex items-center justify-between gap-3 transition-colors duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary/30 ${
                      isSelected
                        ? "bg-surface-light-green text-primary font-semibold"
                        : isHighlighted
                          ? "bg-surface-beige text-primary font-medium"
                          : "text-on-surface hover:bg-surface-beige hover:text-primary"
                    }`}
                  >
                    <span className="truncate">
                      {entry.isAll
                        ? `${tr(label, locale)}: ${tr(entry.label, locale)}`
                        : tr(entry.label, locale)}
                    </span>
                    {isSelected && (
                      <span
                        className="material-symbols-outlined text-[17px] text-accent shrink-0"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                    )}
                  </button>
                  {entry.isAll && filteredOptions.length > 0 && (
                    <div className="my-1 border-b border-surface-container/60" />
                  )}
                </React.Fragment>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default CustomSelect;
