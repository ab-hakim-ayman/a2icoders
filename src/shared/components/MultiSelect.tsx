"use client";

import * as React from "react";
import { X, ChevronDown } from "lucide-react";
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
          "border-border/70 bg-card/40 hover:bg-card/70 hover:border-primary/30 focus:ring-primary/10 box-border flex h-auto min-h-12 w-full items-center justify-between rounded-xl border px-3 py-1.5 text-left text-sm shadow-xs backdrop-blur-md transition-all select-none focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50",
          open && "border-primary ring-primary/15 ring-4",
          className
        )}
      >
        <div className="flex flex-1 flex-wrap items-center gap-1.5">
          {value.length === 0 ? (
            <span className="text-muted-foreground/80 px-1 font-medium">{placeholder}</span>
          ) : (
            <>
              {options
                .filter((opt) => value.includes(opt.value))
                .slice(0, maxCount)
                .map((opt) => (
                  <Badge
                    key={opt.value}
                    variant="secondary"
                    className="bg-background border-border/80 text-foreground flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-all"
                  >
                    <span>{opt.label}</span>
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
                      className="text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer rounded-full p-0.5 outline-hidden transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </span>
                  </Badge>
                ))}

              {value.length > maxCount && (
                <Badge className="bg-primary/10 border-primary/20 text-primary hover:bg-primary/10 rounded-full border px-2.5 py-0.5 text-xs font-bold">
                  +{value.length - maxCount} <I18n>more</I18n>
                </Badge>
              )}
            </>
          )}
        </div>

        <div className="ml-2 flex shrink-0 items-center gap-1">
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
              className="text-muted-foreground/60 hover:text-foreground hover:bg-muted/50 cursor-pointer rounded-md p-1 transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </span>
          )}
          <span className="bg-muted/60 text-muted-foreground inline-flex h-8 w-8 items-center justify-center rounded-none sm:rounded-lg">
            <ChevronDown
              className={cn("h-4 w-4 transition-transform duration-300", open && "rotate-180")}
            />
          </span>
        </div>
      </PopoverTrigger>

      <PopoverContent
        className="border-border bg-popover/95 z-50 w-[var(--radix-popover-trigger-width)] overflow-hidden rounded-xl border p-0 shadow-md backdrop-blur-xl"
        align="start"
      >
        <Command className="bg-transparent">
          <div className="border-border/60 flex items-center border-b px-3">
            <CommandInput
              placeholder="Search..."
              className="placeholder:text-muted-foreground/60 h-10 w-full border-none bg-transparent text-sm focus:ring-0 focus:outline-hidden"
            />
          </div>

          <CommandList className="max-h-64 overflow-y-auto p-1.5">
            <CommandEmpty className="text-muted-foreground p-4 text-center text-xs font-medium">
              <I18n>No results found.</I18n>
            </CommandEmpty>
            <CommandGroup>
              {options.map((option) => {
                const isSelected = value.includes(option.value);
                return (
                  <CommandItem
                    key={option.value}
                    onSelect={() => toggleOption(option.value)}
                    data-checked={isSelected || undefined}
                    className={cn(
                      "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      isSelected && "bg-primary/10 text-primary font-semibold"
                    )}
                  >
                    <span className="truncate">{option.label}</span>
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
