"use client";

import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { cn } from "@/lib/utils";

export interface SegmentedOption<V extends string> {
  value: V;
  label: string;
}

interface SegmentedProps<V extends string> {
  value: V;
  onValueChange: (value: V) => void;
  options: SegmentedOption<V>[];
  label: string;
  className?: string;
}

/** Single-choice pill group built on Radix ToggleGroup (keyboard and screen reader friendly). */
export function Segmented<V extends string>({ value, onValueChange, options, label, className }: SegmentedProps<V>) {
  return (
    <ToggleGroup.Root
      type="single"
      value={value}
      aria-label={label}
      onValueChange={(next) => next && onValueChange(next as V)}
      className={cn("inline-flex rounded-md border border-border bg-background p-0.5", className)}
    >
      {options.map((option) => (
        <ToggleGroup.Item
          key={option.value}
          value={option.value}
          className="min-h-8 cursor-pointer rounded-[5px] px-3 text-sm font-medium text-muted transition-colors hover:text-foreground data-[state=on]:bg-surface-2 data-[state=on]:text-foreground"
        >
          {option.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
