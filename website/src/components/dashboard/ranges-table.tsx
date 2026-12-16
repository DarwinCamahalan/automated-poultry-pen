import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PHASES, phaseForDay } from "@/lib/cycle/targets";
import { cn } from "@/lib/utils";

/** The original "Days Humidity" list, extended with the temperature band the controller uses. */
export function RangesTable({ day }: { day: number | null }) {
  const current = day === null ? null : phaseForDay(day).id;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Target by day</CardTitle>
      </CardHeader>
      <CardContent className="pt-3">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-muted">
              <th scope="col" className="pb-2 font-normal">Days</th>
              <th scope="col" className="pb-2 font-normal">Temp °C</th>
              <th scope="col" className="pb-2 text-right font-normal">Humidity %</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {PHASES.map((phase) => (
              <tr
                key={phase.id}
                aria-current={phase.id === current ? "true" : undefined}
                className={cn("border-t border-border", phase.id === current && "bg-surface-2 font-semibold")}
              >
                <th scope="row" className="py-2 pl-2 text-left font-semibold">{phase.days}</th>
                <td className="py-2">{phase.temperature.min}-{phase.temperature.max}</td>
                <td className="py-2 pr-2 text-right">{phase.humidity.min}-{phase.humidity.max}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
