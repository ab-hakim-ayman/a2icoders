"use client";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";

import {
  Pagination as ShadcnPagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";
import { buttonVariants } from "@/components/ui/button";
import I18n from "@/shared/components/I18n";

export type PaginationVariant =
  "classic" | "glassmorphic" | "brutalist" | "gradient-glow" | "minimal";
export type PaginationSize = "sm" | "md" | "lg";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  showNumbers?: boolean;
  className?: string;
  variant?: PaginationVariant;
  size?: PaginationSize;
  disabled?: boolean;
}

const sizeClasses: Record<PaginationSize, string> = {
  sm: "h-8 w-8 text-xs rounded-lg",
  md: "h-10 w-10 text-sm rounded-xl",
  lg: "h-12 w-12 text-base rounded-xl",
};

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  showFirstLast = true,
  showPrevNext = true,
  showNumbers = true,
  className = "",
  variant = "classic",
  size = "md",
  disabled = false,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const handlePageChange = (page: number) => {
    if (disabled || page < 1 || page > totalPages || page === currentPage) return;
    onPageChange(page);
  };

  const getPageNumbers = (): (number | "dots")[] => {
    const totalNumbers = siblingCount * 2 + 3;
    const totalBlocks = totalNumbers + 2;
    if (totalPages <= totalBlocks) return Array.from({ length: totalPages }, (_, i) => i + 1);

    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);
    const showLeftDots = leftSiblingIndex > 2;
    const showRightDots = rightSiblingIndex < totalPages - 1;

    if (!showLeftDots && showRightDots) {
      const leftItemsCount = 3 + 2 * siblingCount;
      const leftRange = Array.from({ length: leftItemsCount }, (_, i) => i + 1);
      return [...leftRange, "dots", totalPages];
    }
    if (showLeftDots && !showRightDots) {
      const rightItemsCount = 3 + 2 * siblingCount;
      const rightRange = Array.from(
        { length: rightItemsCount },
        (_, i) => totalPages - rightItemsCount + i + 1
      );
      return [1, "dots", ...rightRange];
    }
    if (showLeftDots && showRightDots) {
      const middleRange = Array.from(
        { length: rightSiblingIndex - leftSiblingIndex + 1 },
        (_, i) => leftSiblingIndex + i
      );
      return [1, "dots", ...middleRange, "dots", totalPages];
    }
    return [];
  };

  const pageNumbers = getPageNumbers();

  const isMinimal = variant === "minimal";
  const isBrutalist = variant === "brutalist";
  const isGlass = variant === "glassmorphic";
  const isGlow = variant === "gradient-glow";

  const getDynamicStyles = (isActive: boolean) => {
    if (isActive) {
      if (isBrutalist)
        return "bg-foreground text-background font-black border-2 border-border-strong rounded-none shadow-md pointer-events-none";
      if (isGlow)
        return "bg-primary text-primary-foreground font-bold shadow-sm shadow-primary/40 border-transparent pointer-events-none";
      if (isGlass)
        return "bg-card/20 text-foreground border border-border/40 backdrop-blur-md font-bold pointer-events-none";
      return "bg-primary text-primary-foreground font-bold border-transparent shadow-xs pointer-events-none";
    }

    if (isBrutalist)
      return "bg-card border-2 border-border-strong rounded-none shadow-md font-mono text-foreground hover:bg-muted hover:-translate-y-0.5 active:translate-y-0 cursor-pointer";
    if (isGlass)
      return "bg-card/5 /30 border border-border/40 text-muted-foreground hover:text-foreground hover:bg-card/10 backdrop-blur-xs cursor-pointer";
    if (isGlow)
      return "bg-foreground/80 border border-border text-muted-foreground hover:text-background hover:border-border shadow-inner cursor-pointer";
    if (isMinimal)
      return "bg-transparent border-transparent shadow-none text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer";
    return "bg-card border border-border/80 text-foreground shadow-2xs hover:-translate-y-0.5 hover:border-primary/30 hover:bg-muted hover:text-primary transition-all duration-200 cursor-pointer";
  };

  return (
    <ShadcnPagination
      className={cn("justify-center select-none", className)}
      aria-label="Dynamic Unified Pagination"
    >
      <PaginationContent className={cn("gap-1.5 p-1", isMinimal && "gap-3")}>
        {}
        {showFirstLast && !isMinimal && (
          <PaginationItem>
            <PaginationLink
              isActive={false}
              onClick={() => handlePageChange(1)}
              className={cn(
                sizeClasses[size],
                getDynamicStyles(false),
                (disabled || currentPage === 1) && "pointer-events-none opacity-35"
              )}
              aria-label="First Page"
            >
              <ChevronsLeft className="h-4 w-4 shrink-0" />
            </PaginationLink>
          </PaginationItem>
        )}

        {}
        {showPrevNext && (
          <PaginationItem>
            <PaginationLink
              isActive={false}
              onClick={() => handlePageChange(currentPage - 1)}
              className={cn(
                sizeClasses[size],
                getDynamicStyles(false),
                isMinimal
                  ? "border-border/50 text-foreground flex w-auto items-center gap-1 rounded-xl border px-3"
                  : (disabled || currentPage === 1) && "pointer-events-none opacity-35"
              )}
              aria-label="Previous Page"
            >
              <ChevronLeft className="h-4 w-4 shrink-0" />
              {isMinimal && (
                <span className="pr-1 text-xs font-semibold">
                  <I18n>Prev</I18n>
                </span>
              )}
            </PaginationLink>
          </PaginationItem>
        )}

        {}
        {showNumbers && (
          <>
            {isMinimal ? (
              <PaginationItem>
                <div className="border-border/60 bg-muted/30 text-foreground/90 rounded-full border px-3 py-1.5 text-xs font-bold tracking-tight shadow-2xs">
                  <span className="bg-primary mr-1.5 inline-flex h-1.5 w-1.5 animate-pulse rounded-full" />
                  <I18n>Page</I18n> <span className="text-primary font-black">{currentPage}</span>{" "}
                  <I18n>of</I18n> {totalPages}
                </div>
              </PaginationItem>
            ) : (
              pageNumbers.map((page, index) => {
                if (page === "dots") {
                  return (
                    <PaginationItem key={"dots-" + index}>
                      <PaginationEllipsis
                        className={cn(sizeClasses[size], "text-muted-foreground/60")}
                      />
                    </PaginationItem>
                  );
                }

                const isActive = page === currentPage;
                return (
                  <PaginationItem key={page}>
                    <PaginationLink
                      isActive={isActive}
                      onClick={() => handlePageChange(page)}
                      className={cn(
                        sizeClasses[size],
                        getDynamicStyles(isActive),
                        disabled && "pointer-events-none opacity-50"
                      )}
                      aria-label="Page"
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                );
              })
            )}
          </>
        )}

        {}
        {showPrevNext && (
          <PaginationItem>
            <PaginationLink
              isActive={false}
              onClick={() => handlePageChange(currentPage + 1)}
              className={cn(
                sizeClasses[size],
                getDynamicStyles(false),
                isMinimal
                  ? "border-border/50 text-foreground flex w-auto items-center gap-1 rounded-xl border px-3"
                  : (disabled || currentPage === totalPages) && "pointer-events-none opacity-35"
              )}
              aria-label="Next Page"
            >
              {isMinimal && (
                <span className="pl-1 text-xs font-semibold">
                  <I18n>Next</I18n>
                </span>
              )}
              <ChevronRight className="h-4 w-4 shrink-0" />
            </PaginationLink>
          </PaginationItem>
        )}

        {}
        {showFirstLast && !isMinimal && (
          <PaginationItem>
            <PaginationLink
              isActive={false}
              onClick={() => handlePageChange(totalPages)}
              className={cn(
                sizeClasses[size],
                getDynamicStyles(false),
                (disabled || currentPage === totalPages) && "pointer-events-none opacity-35"
              )}
              aria-label="Last Page"
            >
              <ChevronsRight className="h-4 w-4 shrink-0" />
            </PaginationLink>
          </PaginationItem>
        )}
      </PaginationContent>
    </ShadcnPagination>
  );
}
