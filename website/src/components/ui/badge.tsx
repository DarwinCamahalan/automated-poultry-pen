import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-xs font-semibold uppercase tracking-wide", {
  variants: {
    tone: {
      neutral: "bg-surface-2 text-muted",
      ok: "bg-ok/15 text-ok-on-tint",
      warn: "bg-warn/15 text-warn-on-tint",
      danger: "bg-danger/15 text-danger-on-tint",
      cold: "bg-cold/15 text-cold-on-tint",
      brand: "bg-brand/15 text-brand-on-tint",
    },
  },
  defaultVariants: { tone: "neutral" },
});

export type BadgeTone = NonNullable<VariantProps<typeof badgeVariants>["tone"]>;

export function Badge({
  className,
  tone,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}
