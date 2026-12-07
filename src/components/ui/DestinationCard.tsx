import React from "react";
import { LocaleLink, Tr } from "@/components/providers/LocaleProvider";
import { MediaImage } from "./MediaImage";
import { Badge } from "./Badge";
import { ActionArrowLink } from "./ActionArrowLink";
import { getDocPath } from "@/lib/paths";
import { formatProvinceShortName } from "@/lib/province-utils";
import type { Destination, Province } from "@/payload-types";

export interface DestinationCardProps {
  destination: Destination;
  className?: string;
  priority?: boolean;
}

const kindLabels: Record<string, string> = {
  CRAFT_VILLAGE: "Làng nghề truyền thống",
  ECO_TOUR: "Du lịch sinh thái",
  DESTINATION: "Điểm đến văn hóa",
};

export function DestinationCard({
  destination,
  className = "",
  priority = false,
}: DestinationCardProps) {
  const href = getDocPath("destinations", destination);
  const provinceName =
    typeof destination.province === "object" && destination.province !== null
      ? formatProvinceShortName((destination.province as Province).name)
      : undefined;

  const kindLabel = kindLabels[destination.kind] || "Điểm đến OCOP";

  return (
    <article
      className={`bg-surface-container-lowest rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col group border border-surface-container/60 ${className}`}
    >
      <div className="relative w-full aspect-16/10 overflow-hidden bg-surface-container">
        <MediaImage
          media={destination.coverImage}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="primary"><Tr text={kindLabel} /></Badge>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <div className="h-5 flex items-center justify-between gap-2 mb-1">
            <span className="font-label-sm text-xs text-secondary font-semibold uppercase tracking-wider truncate">
              {provinceName ? provinceName : <Tr text="Điểm đến Việt Nam" />}
            </span>
          </div>
          <div className="min-h-[3.3rem]">
            <h3 className="font-serif text-lg font-bold text-primary group-hover:text-secondary transition-colors line-clamp-2 leading-[1.45] py-[1px]">
              <LocaleLink href={href}>{destination.title}</LocaleLink>
            </h3>
          </div>
          <div className="mt-2 min-h-[2.7rem]">
            <p className="font-body-sm text-xs sm:text-sm text-on-surface-variant line-clamp-2 leading-relaxed">
              {destination.excerpt || (
                <Tr text="Hành trình khám phá không gian văn hóa, làng nghề truyền thống và sinh thái nông thôn đặc sắc." />
              )}
            </p>
          </div>
        </div>

        <div className="pt-4 mt-4 border-t border-surface-container/60 flex items-center justify-between text-xs">
          <ActionArrowLink
            href={href}
            label="Khám phá điểm đến"
            size="sm"
          />
          <span className="text-on-surface-variant/70 flex items-center gap-1 font-body-sm">
            <span className="material-symbols-outlined text-[14px] text-accent">
              explore
            </span>
            <span><Tr text="Trải nghiệm" /></span>
          </span>
        </div>
      </div>
    </article>
  );
}

export default DestinationCard;
