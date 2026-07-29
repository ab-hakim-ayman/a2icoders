import { ReactNode } from "react";

export interface SectionEngineProps<T = any> {
    data: any;
    isLoading?: boolean;
    error?: any;
    pageSize?: number;
    searchPlaceholder?: string;
    categoryKey?: string; // Default: "categories"
    searchFields?: (item: T) => string[];
    renderCard: (item: T) => ReactNode;
    skeletonHeightClassName?: string;
    className?: string;
}