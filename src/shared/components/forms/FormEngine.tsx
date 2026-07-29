"use client";

import React, { useEffect } from "react";
import {
    useForm,
    FormProvider,
    Controller,
    useWatch,
    FieldValues,
    DefaultValues,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Loader2 } from "lucide-react";

import I18n from "@/shared/components/I18n";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

import { Select, MultiSelect } from "@/shared/components";
import { MediaUploader } from "@/components/media/MediaUploader";
import { ContentEditorDynamic as ContentEditor } from "@/components/content/ContentEditorDynamic";
import { FieldSchemaConfig, FormEngineProps } from "./form-engine.types";

export function FormEngine<TFieldValues extends FieldValues>({
    schema,
    config,
    defaultValues,
    onSubmit,
    isSubmitting = false,
    submitText = "Save Changes",
    cancelText = "Cancel",
    onCancel,
    extraActions = [],
    folderPrefix = "a2icoders",
}: FormEngineProps<TFieldValues>) {
    const methods = useForm<TFieldValues>({
        resolver: zodResolver(schema),
        defaultValues: defaultValues as DefaultValues<TFieldValues>,
    });

    const {
        handleSubmit,
        control,
        setValue,
        reset,
        formState: { errors, isDirty },
    } = methods;

    const formValues = useWatch({ control });

    useEffect(() => {
        if (defaultValues && Object.keys(defaultValues).length > 0) {
            reset(defaultValues as DefaultValues<TFieldValues>);
        }
    }, [defaultValues, reset]);

    const renderField = (
        field: FieldSchemaConfig<TFieldValues>,
        sectionTitle?: string
    ) => {
        const errorMsg = errors[field.name]?.message as string | undefined;

        // 🎯 Fix Duplicate Label Issue
        const fieldLabelClean = (field.label || "").trim().toLowerCase();
        const sectionTitleClean = (sectionTitle || "").trim().toLowerCase();

        // Check if duplicate OR if label is broken like "p*"
        const isDuplicateLabel =
            fieldLabelClean === sectionTitleClean || fieldLabelClean === "p*";

        return (
            <div
                key={field.name as string}
                className={`col-span-12 ${field.gridSpan ? `md:col-span-${field.gridSpan}` : "md:col-span-12"
                    } space-y-1.5`}
            >
                {/* Render label ONLY if it's NOT a switch and NOT duplicate/broken */}
                {field.type !== "switch" && field.label && !isDuplicateLabel && (
                    <label className="text-foreground/80 block text-[11px] font-bold tracking-widest uppercase">
                        <I18n>{field.label}</I18n>{" "}
                        {field.required && <span className="text-destructive ml-0.5">*</span>}
                    </label>
                )}

                <Controller
                    name={field.name}
                    control={control}
                    render={({ field: controllerField }) => {
                        switch (field.type) {
                            case "text":
                            case "password":
                            case "date":
                            case "datetime-local":
                                return (
                                    <Input
                                        {...controllerField}
                                        type={field.type}
                                        placeholder={field.placeholder}
                                        value={controllerField.value ?? ""}
                                        className="bg-background/60 border-border/80 focus-visible:ring-primary/20 h-9 rounded-xl text-xs backdrop-blur-md transition-all focus-visible:ring-2"
                                    />
                                );

                            case "number":
                                return (
                                    <Input
                                        type="number"
                                        {...controllerField}
                                        value={controllerField.value ?? ""}
                                        onChange={(e) =>
                                            controllerField.onChange(
                                                e.target.value === "" ? null : Number(e.target.value)
                                            )
                                        }
                                        className="bg-background/60 border-border/80 focus-visible:ring-primary/20 h-9 rounded-xl text-xs backdrop-blur-md transition-all focus-visible:ring-2"
                                    />
                                );

                            case "textarea":
                                return (
                                    <Textarea
                                        {...controllerField}
                                        rows={3}
                                        placeholder={field.placeholder}
                                        value={controllerField.value ?? ""}
                                        className="bg-background/60 border-border/80 focus-visible:ring-primary/20 resize-none rounded-xl text-xs backdrop-blur-md transition-all focus-visible:ring-2"
                                    />
                                );

                            case "tags":
                                return (
                                    <Input
                                        {...controllerField}
                                        placeholder={field.placeholder}
                                        value={
                                            Array.isArray(controllerField.value)
                                                ? controllerField.value.join(", ")
                                                : ""
                                        }
                                        onChange={(e) =>
                                            controllerField.onChange(
                                                e.target.value
                                                    .split(",")
                                                    .map((s) => s.trim())
                                                    .filter(Boolean)
                                            )
                                        }
                                        className="bg-background/60 border-border/80 focus-visible:ring-primary/20 h-9 rounded-xl text-xs backdrop-blur-md transition-all focus-visible:ring-2"
                                    />
                                );

                            case "custom":
                                return (
                                    <>{field.renderCustom ? field.renderCustom(methods) : null}</>
                                );

                            case "select":
                                return (
                                    <Select
                                        name={field.name as string}
                                        value={controllerField.value ?? ""}
                                        onValueChange={controllerField.onChange}
                                        options={field.options || []}
                                        placeholder={field.placeholder || "Select option..."}
                                    />
                                );

                            case "multiselect":
                                return (
                                    <MultiSelect
                                        options={field.options || []}
                                        value={
                                            Array.isArray(controllerField.value)
                                                ? controllerField.value
                                                : []
                                        }
                                        onChange={controllerField.onChange}
                                        placeholder={field.placeholder || "Select options..."}
                                    />
                                );

                            case "switch":
                                return (
                                    <div className="border border-border/60 bg-muted/20 flex items-center gap-3 rounded-xl p-2.5">
                                        <Switch
                                            id={field.name as string}
                                            checked={!!controllerField.value}
                                            onCheckedChange={controllerField.onChange}
                                        />
                                        <label
                                            htmlFor={field.name as string}
                                            className="text-foreground cursor-pointer text-xs font-semibold select-none"
                                        >
                                            <I18n>{field.label}</I18n>
                                        </label>
                                    </div>
                                );

                            case "media": {
                                const altTextVal = field.altTextField
                                    ? methods.watch(field.altTextField)
                                    : "";
                                return (
                                    <MediaUploader
                                        label="" // Pass empty to prevent nested component from rendering duplicate header
                                        value={
                                            typeof controllerField.value === "string"
                                                ? controllerField.value
                                                : null
                                        }
                                        onChange={(val) =>
                                            controllerField.onChange(
                                                typeof val === "string" ? val : null
                                            )
                                        }
                                        folder={`${folderPrefix}/${field.mediaFolder || "general"
                                            }`}
                                        accept={field.acceptMedia}
                                        multiple={false}
                                        showAltText={field.showAltText}
                                        altText={typeof altTextVal === "string" ? altTextVal : ""}
                                        onAltTextChange={(val) => {
                                            if (field.altTextField) {
                                                setValue(field.altTextField, (val || null) as any);
                                            }
                                        }}
                                    />
                                );
                            }

                            case "media-gallery": {
                                const altTextsVal = field.altTextsField
                                    ? methods.watch(field.altTextsField)
                                    : undefined;
                                return (
                                    <MediaUploader
                                        label="" // Pass empty to prevent nested component from rendering duplicate header
                                        value={
                                            Array.isArray(controllerField.value)
                                                ? controllerField.value
                                                : []
                                        }
                                        onChange={(val) =>
                                            controllerField.onChange(Array.isArray(val) ? val : [])
                                        }
                                        folder={`${folderPrefix}/${field.mediaFolder || "gallery"
                                            }`}
                                        multiple={true}
                                        showAltText={field.showAltText}
                                        altTexts={
                                            Array.isArray(altTextsVal) ? altTextsVal : undefined
                                        }
                                        onAltTextsChange={(newAltTexts) => {
                                            if (field.altTextsField) {
                                                setValue(field.altTextsField, newAltTexts as any);
                                            }
                                        }}
                                    />
                                );
                            }

                            case "editor":
                                return (
                                    <ContentEditor
                                        {...field.editorProps}
                                        variant={field.editorProps?.variant || "blog"}
                                        value={controllerField.value as any}
                                        onChange={(doc: any) => {
                                            controllerField.onChange(doc);
                                            if (field.onEditorChangeExtra) {
                                                field.onEditorChangeExtra(doc, methods);
                                            }
                                        }}
                                    />
                                );

                            case "slug":
                                return (
                                    <SlugAutoInput
                                        field={field}
                                        controllerField={controllerField}
                                        control={control}
                                        setValue={setValue}
                                    />
                                );

                            default:
                                return <React.Fragment />;
                        }
                    }}
                />

                {field.description && (
                    <p className="text-muted-foreground text-[11px] leading-tight">
                        {field.description}
                    </p>
                )}
                {errorMsg && (
                    <p className="text-destructive text-xs font-semibold animate-in fade-in-50">
                        {errorMsg}
                    </p>
                )}
            </div>
        );
    };

    return (
        <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-6 select-none">
                {/* Vercel Style Card Sections */}
                {config.sections.map((section, idx) => (
                    <div
                        key={idx}
                        className="border border-border/70 bg-card/40 backdrop-blur-md rounded-2xl p-4 md:p-5 shadow-2xs space-y-4"
                    >
                        {section.title && (
                            <div className="border-b border-border/50 pb-2.5">
                                <h3 className="text-foreground text-xs font-bold tracking-widest uppercase">
                                    <I18n>{section.title}</I18n>
                                </h3>
                                {section.description && (
                                    <p className="text-muted-foreground text-xs mt-0.5">
                                        {section.description}
                                    </p>
                                )}
                            </div>
                        )}
                        <div className="grid grid-cols-12 gap-4">
                            {section.fields
                                .filter(
                                    (field) => !field.condition || field.condition(formValues)
                                )
                                .map((field) => renderField(field, section.title))}
                        </div>
                    </div>
                ))}

                {Object.keys(errors).length > 0 && (
                    <Alert
                        variant="destructive"
                        className="border-destructive/30 bg-destructive/10 rounded-2xl p-3.5"
                    >
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription className="text-xs font-semibold">
                            <I18n>Please resolve errors before saving:</I18n>{" "}
                            {Object.keys(errors).join(", ")}
                        </AlertDescription>
                    </Alert>
                )}

                {/* Floating Bottom Bar */}
                <div className="border border-border/80 bg-card/80 backdrop-blur-md sticky bottom-4 z-20 flex flex-col-reverse sm:flex-row items-center justify-between rounded-2xl p-3 shadow-xl gap-3">
                    <div className="flex items-center gap-2 w-full sm:w-auto justify-start px-1">
                        <span
                            className={`h-2 w-2 rounded-full ${isDirty ? "bg-amber-500 animate-pulse" : "bg-emerald-500"
                                }`}
                        />
                        <span className="text-muted-foreground text-xs font-semibold">
                            {isDirty ? (
                                <I18n>Unsaved Changes</I18n>
                            ) : (
                                <I18n>All Changes Saved</I18n>
                            )}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end flex-wrap">
                        {extraActions.map((action, i) => (
                            <Button
                                key={i}
                                type={action.type || "button"}
                                variant={action.variant || "outline"}
                                onClick={action.onClick}
                                disabled={action.disabled || action.isLoading || isSubmitting}
                                className="h-8 rounded-xl px-3 text-xs font-bold shadow-2xs"
                            >
                                {action.isLoading ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" />
                                ) : action.icon ? (
                                    <span className="mr-1.5">{action.icon}</span>
                                ) : null}
                                <I18n>{action.label}</I18n>
                            </Button>
                        ))}

                        {cancelText !== null && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={onCancel || (() => window.history.back())}
                                className="border-border/80 h-8 rounded-xl px-3.5 text-xs font-bold shadow-2xs"
                            >
                                <I18n>{cancelText}</I18n>
                            </Button>
                        )}

                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="bg-primary text-primary-foreground hover:bg-primary/90 h-8 rounded-xl px-4 text-xs font-bold shadow-2xs transition-all"
                        >
                            {isSubmitting ? (
                                <span className="flex items-center gap-2">
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                    <I18n>Saving...</I18n>
                                </span>
                            ) : (
                                <I18n>{submitText}</I18n>
                            )}
                        </Button>
                    </div>
                </div>
            </form>
        </FormProvider>
    );
}

function SlugAutoInput({ field, controllerField, control, setValue }: any) {
    const sourceValue = useWatch({
        control,
        name: field.sourceField || "title",
    });

    useEffect(() => {
        if (sourceValue && !controllerField.value) {
            const generatedSlug = sourceValue
                .toLowerCase()
                .replace(/[^\w\s-]/g, "")
                .replace(/\s+/g, "-")
                .replace(/--+/g, "-")
                .trim();
            setValue(field.name, generatedSlug, { shouldValidate: true });
        }
    }, [sourceValue, field.name, setValue, controllerField.value]);

    return (
        <Input
            {...controllerField}
            value={controllerField.value ?? ""}
            className="bg-background/60 border-border/80 focus-visible:ring-primary/20 h-9 font-mono text-xs rounded-xl transition-all focus-visible:ring-2"
        />
    );
}