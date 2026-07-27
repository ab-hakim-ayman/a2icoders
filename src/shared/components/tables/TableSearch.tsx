"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface TableSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function TableSearch({
  value,
  onChange,
  placeholder = "Search...",
  className,
}: TableSearchProps) {
  return (
    <div className={cn("group relative flex max-w-sm items-center", className)}>
      <Search className="text-muted-foreground/65 group-focus-within:text-primary absolute left-3.5 h-4 w-4 transition-colors duration-200" />
      <Input
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border-border bg-background/50 focus-visible:bg-background focus-visible:ring-primary/30 h-10 rounded-xl pl-10 shadow-sm transition-all duration-200 focus-visible:ring-2 focus-visible:ring-offset-0"
      />
    </div>
  );
}
