import type { LucideIcon } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

interface DeviceCardProps {
  name: string;
  icon: LucideIcon;
  /** null until the first value arrives. */
  active: boolean | null;
  /** Text after "Status:". */
  stateLabel: string;
  iconClassName?: string;
  /** Colour of the icon while on. */
  onColour: string;
}

/** One controlled device. Same wording as before: name and "Status: ON/OFF". */
export function DeviceCard({ name, icon: Glyph, active, stateLabel, iconClassName, onColour }: DeviceCardProps) {
  const on = active === true;

  return (
    <div className="relative flex flex-col gap-2 rounded-lg border border-border bg-surface p-3 lg:flex-row lg:items-center lg:gap-4 lg:px-4 lg:py-3">
      <Icon
        as={Glyph}
        size="lg"
        className={cn("transition-colors", on ? [onColour, iconClassName] : "text-muted/60")}
      />
      <div className="min-w-0 flex-1 break-words">
        <p className="font-semibold">{name}</p>
        <p className="text-xs text-muted sm:text-sm">
          Status:{" "}
          <span role="status" className={cn("font-mono font-semibold", on ? "text-ok" : "text-foreground")}>
            {active === null ? "..." : stateLabel}
          </span>
        </p>
      </div>
      <span className={cn("absolute right-3 top-3 size-2.5 rounded-full lg:static", on ? "bg-ok" : "bg-border")} aria-hidden />
    </div>
  );
}
