"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    Pencil,
    Trash2,
    ExternalLink,
    Calendar,
    Sparkles,
    Check,
    X,
    User as UserIcon,
    ArrowUpRight,
} from "lucide-react";
import I18n from "@/shared/components/I18n";
import { ContentRenderer } from "@/components/content/ContentRenderer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DetailEngineProps, DetailFieldConfig, DetailSectionConfig, RelatedSectionConfig } from "./detail-engine.types";

export function DetailEngine<T extends Record<string, any>>({
    data,
    config,
}: DetailEngineProps<T>) {
    if (!data) return null;

    const getNestedValue = (obj: any, path: string) => {
        if (!path) return undefined;
        return path.split(".").reduce((acc, part) => acc && acc[part], obj);
    };

    const renderFieldValue = (field: DetailFieldConfig<T>) => {
        if (field.render) return field.render(data);

        const val = getNestedValue(data, field.key as string);

        switch (field.type) {
            case "text":
                return (
                    <span className="text-foreground text-sm font-medium break-words">
                        {val ?? <span className="text-muted-foreground/40">—</span>}
                    </span>
                );

            case "boolean":
                return (
                    <div className="flex items-center gap-1.5">
                        {val ? (
                            <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-[10px] font-bold uppercase tracking-wider">
                                <Check className="w-3 h-3 mr-1" />
                                Yes
                            </Badge>
                        ) : (
                            <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                                <X className="w-3 h-3 mr-1" />
                                No
                            </Badge>
                        )}
                    </div>
                );

            case "badge":
            case "status":
                return val ? (
                    <Badge
                        variant={val === "PUBLISHED" || val === "ACTIVE" ? "default" : "secondary"}
                        className="text-[10px] uppercase font-bold tracking-wider rounded-md"
                    >
                        {String(val)}
                    </Badge>
                ) : (
                    <span className="text-muted-foreground/40">—</span>
                );

            case "date":
            case "datetime":
                return val ? (
                    <span className="text-foreground font-mono text-xs inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                        {new Date(val).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            ...(field.type === "datetime" ? { hour: "2-digit", minute: "2-digit" } : {}),
                        })}
                    </span>
                ) : (
                    <span className="text-muted-foreground/40">—</span>
                );

            case "link":
                return val ? (
                    <a
                        href={String(val)}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary hover:underline font-mono text-xs inline-flex items-center gap-1 truncate max-w-full"
                    >
                        {String(val)}
                        <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                ) : (
                    <span className="text-muted-foreground/40">N/A</span>
                );

            case "user":
                return val ? (
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                            <UserIcon className="w-3 h-3" />
                        </div>
                        <span className="text-foreground text-xs font-medium">{String(val)}</span>
                    </div>
                ) : (
                    <span className="text-muted-foreground/40">—</span>
                );

            case "media":
                return val ? (
                    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted/20 group">
                        <Image
                            src={String(val)}
                            alt=""
                            fill
                            unoptimized
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>
                ) : (
                    <div className="flex h-20 w-full items-center justify-center rounded-xl border border-dashed border-border bg-muted/10 text-xs text-muted-foreground">
                        <I18n>No Media</I18n>
                    </div>
                );

            case "media-gallery": {
                const gallery = Array.isArray(val) ? val : [];
                return gallery.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {gallery.map((imgUrl: string, idx: number) => (
                            <div key={idx} className="relative aspect-square overflow-hidden rounded-xl border border-border bg-muted/20 group">
                                <Image
                                    src={imgUrl}
                                    alt=""
                                    fill
                                    unoptimized
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                        ))}
                    </div>
                ) : (
                    <span className="text-muted-foreground/40 text-xs">No gallery images available</span>
                );
            }

            case "editor":
                return val ? (
                    <div className="mt-2 rounded-xl border border-border bg-background/30 p-4">
                        <ContentRenderer content={val} variant={(field.editorVariant as any) || "blog"} />
                    </div>
                ) : (
                    <span className="text-muted-foreground/40 text-xs italic">No content available</span>
                );

            default:
                return String(val ?? "—");
        }
    };

    const renderSection = (section: DetailSectionConfig<T>, index: number) => (
        <Card key={index} className="border-border bg-card/60 rounded-xl shadow-xs backdrop-blur-xs">
            <CardContent className="p-6 space-y-4">
                {section.title && (
                    <div className="border-b border-border pb-3">
                        <h3 className="text-foreground text-xs font-bold uppercase tracking-wider">
                            <I18n>{section.title}</I18n>
                        </h3>
                        {section.description && (
                            <p className="text-muted-foreground text-xs mt-0.5">{section.description}</p>
                        )}
                    </div>
                )}
                <div className="grid grid-cols-12 gap-4">
                    {section.fields.map((field, fIdx) => (
                        <div
                            key={fIdx}
                            className={`col-span-12 ${field.gridSpan ? `md:col-span-${field.gridSpan}` : "md:col-span-12"
                                } space-y-1.5 bg-muted/20 p-3 rounded-lg border border-border/50`}
                        >
                            <span className="text-muted-foreground text-[11px] font-bold uppercase tracking-wider block">
                                <I18n>{field.label}</I18n>
                            </span>
                            <div>{renderFieldValue(field)}</div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );

    const renderRelated = (rel: RelatedSectionConfig<T>, index: number) => {
        const records = rel.getRecords(data);
        if (!records || records.length === 0) return null;

        return (
            <Card key={index} className="border-border bg-card/60 rounded-xl shadow-xs backdrop-blur-xs">
                <CardContent className="p-6 space-y-3">
                    <div className="border-b border-border pb-3 flex items-center justify-between">
                        <h3 className="text-foreground text-xs font-bold uppercase tracking-wider">
                            <I18n>{rel.title}</I18n>
                        </h3>
                        <Badge variant="secondary" className="text-[10px]">
                            {records.length}
                        </Badge>
                    </div>

                    {rel.variant === "badges" ? (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                            {records.map((rec) => (
                                <Link key={rec.id} href={`/admin/${rel.hrefPrefix}/${rec.id}`}>
                                    <Badge
                                        variant="outline"
                                        className="hover:border-primary/50 transition-colors cursor-pointer text-xs py-1 px-2.5 rounded-lg flex items-center gap-1"
                                    >
                                        {rec.title}
                                        <ArrowUpRight className="w-3 h-3 text-muted-foreground" />
                                    </Badge>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-1.5 pt-1">
                            {records.map((rec) => (
                                <Link
                                    key={rec.id}
                                    href={`/admin/${rel.hrefPrefix}/${rec.id}`}
                                    className="flex items-center justify-between p-2.5 rounded-lg hover:bg-muted/50 border border-transparent hover:border-border transition-all"
                                >
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold text-foreground truncate">{rec.title}</p>
                                        {rec.subtitle && <p className="text-[11px] text-muted-foreground truncate">{rec.subtitle}</p>}
                                    </div>
                                    <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                                </Link>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        );
    };

    const titleVal = getNestedValue(data, config.titleKey as string);
    const subtitleVal = config.subtitleKey ? getNestedValue(data, config.subtitleKey as string) : null;
    const statusVal = config.statusKey ? getNestedValue(data, config.statusKey as string) : null;
    const isFeaturedVal = config.isFeaturedKey ? getNestedValue(data, config.isFeaturedKey as string) : false;
    const HeaderIcon = config.headerIcon;

    return (
        <div className="container-custom space-y-6 pb-12">
            {/* Vercel Header Section */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between border-b border-border pb-6">
                <div className="flex items-start gap-4">
                    {HeaderIcon && (
                        <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 text-primary shrink-0">
                            <HeaderIcon className="w-6 h-6" />
                        </div>
                    )}
                    <div className="space-y-1">
                        {config.eyebrow && (
                            <p className="text-primary text-[11px] font-bold tracking-widest uppercase">
                                <I18n>{config.eyebrow}</I18n>
                            </p>
                        )}
                        <div className="flex items-center gap-3 flex-wrap">
                            <h1 className="text-2xl font-bold tracking-tight text-foreground">{titleVal}</h1>
                            {statusVal && (
                                <Badge
                                    variant={statusVal === "PUBLISHED" || statusVal === "ACTIVE" ? "default" : "secondary"}
                                    className="uppercase text-[10px] tracking-wider rounded-md font-bold"
                                >
                                    {statusVal}
                                </Badge>
                            )}
                            {isFeaturedVal && (
                                <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/20 text-[10px] font-bold uppercase tracking-wider">
                                    <Sparkles className="w-3 h-3 mr-1" />
                                    Featured
                                </Badge>
                            )}
                        </div>
                        {subtitleVal && <p className="text-muted-foreground text-xs max-w-2xl">{subtitleVal}</p>}
                    </div>
                </div>

                {/* Action Controls */}
                <div className="flex items-center gap-2.5">
                    {config.actions?.backHref && (
                        <Link href={config.actions.backHref}>
                            <Button variant="outline" size="sm" className="h-9 rounded-xl border-border px-3 text-xs">
                                <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
                                <I18n>Back</I18n>
                            </Button>
                        </Link>
                    )}

                    {config.actions?.editHref && (
                        <Link href={config.actions.editHref}>
                            <Button size="sm" className="bg-primary text-primary-foreground h-9 rounded-xl px-4 text-xs font-semibold">
                                <Pencil className="w-3.5 h-3.5 mr-1.5" />
                                <I18n>Edit</I18n>
                            </Button>
                        </Link>
                    )}

                    {config.actions?.onDelete && (
                        <Button
                            variant="destructive"
                            size="sm"
                            onClick={config.actions.onDelete}
                            disabled={config.actions.isDeleting}
                            className="h-9 rounded-xl px-3 text-xs"
                        >
                            <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                    )}
                </div>
            </div>

            {/* Grid Structure */}
            <div className="grid grid-cols-12 gap-6 items-start">
                {/* Main Content Area */}
                <div className="col-span-12 lg:col-span-8 space-y-6">
                    {config.mainSections.map((sec, i) => renderSection(sec, i))}
                </div>

                {/* Sidebar Area */}
                <div className="col-span-12 lg:col-span-4 space-y-6">
                    {config.sidebarSections.map((sec, i) => renderSection(sec, i))}
                    {config.relatedSections?.map((rel, i) => renderRelated(rel, i))}
                </div>
            </div>
        </div>
    );
}