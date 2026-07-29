import { ReactNode } from "react";

export type CardVariant = "classic" | "glassmorphic" | "brutalist" | "gradient-glow" | "banner";
export type CardLayout = "vertical" | "horizontal";
export type CardSize = "sm" | "md" | "lg";
export type ImageVariant = "cover" | "logo" | "icon";
export type ImageAlignment = "start" | "center";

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

    // Flexible Image / Logo / Icon Keys Support
    imageKey?: keyof T | string;
    cardImageKey?: keyof T | string;
    logoKey?: keyof T | string;
    iconKey?: keyof T | string;

    // Rendering Type Flags & Alignments
    imageVariant?: ImageVariant;
    isLogo?: boolean;
    isIcon?: boolean;
    logoAlignment?: ImageAlignment; // "start" or "center"
    iconAlignment?: ImageAlignment; // 🟢 "start" or "center" specifically for icons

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