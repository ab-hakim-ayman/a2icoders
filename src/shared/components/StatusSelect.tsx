"use client";

import {
  Select as BaseSelect,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export type StatusValue = "DRAFT" | "PUBLISHED" | "ARCHIVED" | "PENDING" | "ACTIVE" | "INACTIVE" | string;

export type StatusOption = {
  label: string;
  value: StatusValue;
  dotColor?: string;
};

const defaultStatusOptions: StatusOption[] = [
  { label: "Published", value: "PUBLISHED", dotColor: "bg-emerald-500" },
  { label: "Draft", value: "DRAFT", dotColor: "bg-zinc-400" },
  { label: "Archived", value: "ARCHIVED", dotColor: "bg-slate-400" },
];

export type StatusSelectProps = {
  value?: string;
  onChange?: (value: string) => void;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  placeholder?: string;
  options?: StatusOption[];
};

export function StatusSelect({
  value,
  onChange,
  name,
  required,
  disabled,
  className,
  placeholder = "Select status",
  options = defaultStatusOptions,
}: StatusSelectProps) {
  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <BaseSelect
      name={name}
      value={value}
      onValueChange={(val) => onChange?.(val || "")}
      disabled={disabled}
      required={required}
    >
      {/* 🟢 Vercel Style Select Trigger */}
      <SelectTrigger
        className={cn(
          "box-border flex h-10 w-full items-center justify-between gap-2.5 rounded-xl border border-border/80 bg-card/60 px-3.5 py-2 text-left text-xs sm:text-sm font-semibold text-foreground shadow-2xs backdrop-blur-md transition-all duration-200 select-none",
          "hover:border-border hover:bg-card/90",
          "focus:border-primary/50 focus:bg-background focus:outline-none focus:ring-2 focus:ring-primary/10",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "[&>svg]:text-muted-foreground/80 [&>svg]:size-4 [&>svg]:transition-transform data-[state=open]:[&>svg]:rotate-180",
          className
        )}
      >
        <div className="flex items-center gap-2 truncate">
          {selectedOption?.dotColor && (
            <span className={cn("h-2 w-2 rounded-full shrink-0", selectedOption.dotColor)} />
          )}
          <SelectValue placeholder={placeholder} />
        </div>
      </SelectTrigger>

      {/* 🟢 Floating Menu List */}
      <SelectContent
        className={cn(
          "z-50 max-h-60 w-[var(--radix-select-trigger-width)] overflow-y-auto rounded-xl border border-border/80 bg-popover/90 p-1 text-popover-foreground shadow-xl backdrop-blur-xl",
          "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
          "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95"
        )}
      >
        <div className="grid w-full gap-0.5">
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className={cn(
                "relative flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-xs sm:text-sm font-medium text-foreground/90 transition-colors select-none outline-none",
                "hover:bg-muted/80 hover:text-foreground",
                "focus:bg-muted/80 focus:text-foreground",
                "data-[selected]:bg-primary/10 data-[selected]:text-primary data-[selected]:font-semibold"
              )}
            >
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "h-2 w-2 rounded-full shrink-0",
                    option.dotColor || "bg-muted-foreground/50"
                  )}
                />
                <span>{option.label}</span>
              </div>
            </SelectItem>
          ))}
        </div>
      </SelectContent>
    </BaseSelect>
  );
}