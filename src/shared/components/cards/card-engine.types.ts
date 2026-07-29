import { ReactNode } from "react";

export type CardVariant = "classic" | "glassmorphic" | "brutalist" | "gradient-glow" | "banner";
export type CardLayout = "vertical" | "horizontal";
export type CardSize = "sm" | "md" | "lg";

export interface CardBadge {
    label: string;
    href?: string;
    variant?: "default" | "outline" | "secondary" | "emerald" | "amber";
}

export interface CardMetaItem {
    icon?: ReactNode;
    text: string;
}

export interface CardConfig<T = any> {
    // Primary Navigation & Data Keys
    href: string | ((item: T) => string);
    titleKey: keyof T | string;
    descriptionKey?: keyof T | string;
    imageKey?: keyof T | string;

    // Custom Formatter Hooks
    getTitle?: (item: T) => string;
    getDescription?: (item: T) => string;
    getImage?: (item: T) => string | undefined;

    // Metadata & Taxonomy
    getMetaItems?: (item: T) => CardMetaItem[];
    getBadges?: (item: T) => CardBadge[];

    // Action Callout
    actionLabel?: string;
}

export interface CardEngineProps<T = any> {
    data: T;
    config: CardConfig<T>;
    variant?: CardVariant;
    layout?: CardLayout;
    size?: CardSize;
    className?: string;
}