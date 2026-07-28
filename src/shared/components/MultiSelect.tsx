"use client";

import * as React from "react";
import { X, ChevronDown, Check } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";

type MultiSelectOption = {
  label: string;
  value: string;
};

interface MultiSelectProps {
  options: MultiSelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  maxCount?: number;
}

export function MultiSelect({
  options,
  value = [],
  onChange,
  placeholder = "Select options...",
  className,
  disabled = false,
  maxCount = 3,
}: MultiSelectProps) {
  const [open, setOpen] = React.useState(false);

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (disabled) return;
      if (e.key === "Backspace" && value.length > 0) {
        onChange(value.slice(0, -1));
      }
    },
    [value, onChange, disabled]
  );

  const toggleOption = React.useCallback(
    (optionValue: string) => {
      const newValue = value.includes(optionValue)
        ? value.filter((v) => v !== optionValue)
        : [...value, optionValue];
      onChange(newValue);
    },
    [value, onChange]
  );

  const removeOption = React.useCallback(
    (optionValue: string, e: React.MouseEvent | React.KeyboardEvent) => {
      e.stopPropagation();
      onChange(value.filter((v) => v !== optionValue));
    },
    [value, onChange]
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        disabled={disabled}
        onKeyDown={handleKeyDown}
        className={cn(
          "border-border bg-card text-foreground flex h-10 w-full items-center justify-between gap-2 rounded-lg border px-3 text-sm shadow-xs transition-all select-none focus:outline-hidden",
          "hover:border-primary/30 hover:bg-accent/50",
          "focus-visible:border-primary focus-visible:ring-primary/20 focus-visible:ring-[3px]",
          open && "border-primary ring-primary/20 ring-[3px]",
          disabled && "pointer-events-none opacity-50",
          className
        )}
      >
        <div className="flex flex-1 flex-wrap items-center gap-1 overflow-hidden">
          {value.length === 0 ? (
            <span className="text-muted-foreground/70 px-1 text-sm font-normal">{placeholder}</span>
          ) : (
            <>
              {options
                .filter((opt) => value.includes(opt.value))
                .slice(0, maxCount)
                .map((opt) => (
                  <Badge
                    key={opt.value}
                    variant="secondary"
                    className={cn(
                      "bg-muted/70 text-foreground flex shrink-0 items-center gap-1 rounded-md border-0 px-2 py-0 text-xs font-medium transition-colors",
                      "hover:bg-muted"
                    )}
                  >
                    <span className="max-w-[120px] truncate">{opt.label}</span>
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={(e) => removeOption(opt.value, e)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          removeOption(opt.value, e);
                        }
                      }}
                      className="text-muted-foreground hover:text-foreground ml-1 inline-flex cursor-pointer rounded-sm p-1 outline-hidden transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </span>
                  </Badge>
                ))}

              {value.length > maxCount && (
                <Badge
                  variant="secondary"
                  className="bg-muted/70 text-muted-foreground shrink-0 rounded-md border-0 px-2 py-0 text-xs font-medium"
                >
                  +{value.length - maxCount}
                </Badge>
              )}
            </>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-0.5">
          {value.length > 0 && (
            <span
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                onChange([]);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onChange([]);
                }
              }}
              className="text-muted-foreground hover:text-foreground inline-flex cursor-pointer rounded p-1 transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </span>
          )}
          <ChevronDown
            className={cn(
              "text-muted-foreground/50 h-4 w-4 transition-transform duration-200",
              open && "rotate-180"
            )}
          />
        </div>
      </PopoverTrigger>

      <PopoverContent
        className="w-[var(--radix-popover-trigger-width)] overflow-hidden rounded-lg border p-0 shadow-lg"
        align="start"
        sideOffset={4}
      >
        <Command className="bg-transparent">
          <div className="px-2 pt-2">
            <CommandInput
              placeholder="Search..."
              className="placeholder:text-muted-foreground/40 flex h-10 w-full border-0 bg-transparent text-sm outline-hidden focus:ring-0"
            />
          </div>

          <div className="bg-border/50 mx-2 my-1 h-px" />

          <CommandList className="max-h-60 overflow-y-auto p-1 pt-0.5">
            <CommandEmpty className="text-muted-foreground/60 py-8 text-center text-xs font-medium">
              <I18n>No results found.</I18n>
            </CommandEmpty>
            <CommandGroup>
              {options.map((option) => {
                const isSelected = value.includes(option.value);
                return (
                  <CommandItem
                    key={option.value}
                    onSelect={() => toggleOption(option.value)}
                    className={cn(
                      "flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-sm transition-colors",
                      isSelected
                        ? "bg-primary/5 text-primary font-medium"
                        : "text-foreground/80 hover:bg-accent"
                    )}
                  >
                    <span className="truncate">{option.label}</span>
                    {isSelected && (
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center">
                        <Check className="text-primary h-3.5 w-3.5" />
                      </span>
                    )}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
