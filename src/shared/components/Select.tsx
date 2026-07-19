"use client";

import { ChevronDown } from "lucide-react";
import {
  Select as BaseSelect,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { cn } from "@/lib/utils";

type SelectOption = {
  label: string;
  value: string;
};

interface SelectProps {
  ariaLabel?: string;
  className?: string;
  defaultValue?: string;
  disabled?: boolean;
  name?: string;

  onValueChange?: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  required?: boolean;
  value?: string;
}

export function Select({
  ariaLabel,
  className,
  defaultValue,
  disabled = false,
  name,
  onValueChange,
  options,
  placeholder = "Select an option",
  required = false,
  value,
}: SelectProps) {
  return (
    <BaseSelect
      name={name}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(val) => {
        if (onValueChange) {
          onValueChange(val || "");
        }
      }}
      disabled={disabled}
      required={required}
    >
      <SelectTrigger
        aria-label={ariaLabel}
        className={cn(
          "border-border/70 bg-card/40 text-foreground shadow-3xs hover:bg-card/70 hover:border-primary/30 focus:ring-primary/10 [&>svg]:text-muted-foreground box-border flex h-12 w-full items-center justify-between gap-3 rounded-xl border px-4 text-left text-sm backdrop-blur-md transition-all select-none focus:ring-4 [&>svg]:size-4",
          className
        )}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>

      <SelectContent className="border-border bg-popover/90 z-50 max-h-72 overflow-y-auto rounded-xl border p-1.5 shadow-xs backdrop-blur-md">
        <div className="box-border grid w-full gap-0.5">
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="text-foreground/90 data-[selected]:bg-primary/10 data-[selected]:text-primary data-[highlighted]:bg-muted data-[highlighted]:text-foreground cursor-pointer rounded-xl px-3 py-2.5 text-left text-sm outline-hidden transition-colors select-none"
            >
              {option.label}
            </SelectItem>
          ))}
        </div>
      </SelectContent>
    </BaseSelect>
  );
}
