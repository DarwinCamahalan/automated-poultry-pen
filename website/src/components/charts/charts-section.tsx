"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCycleHistory } from "@/hooks/use-cycle-history";
import { useTodaySeries } from "@/hooks/use-today-series";
import { phaseForDay } from "@/lib/cycle/targets";
import { ChartLegend } from "./chart-legend";
import { DaySelector, type DayChoice } from "./day-selector";
import { HUMIDITY_LINES, TEMPERATURE_LINES } from "./lines";
import { SeriesChart } from "./series-chart-lazy";

/** Temperature and humidity over time, for today or any past day, against that day's target. */
export function ChartsSection({ currentDay }: { currentDay: number | null }) {
  const [choice, setChoice] = useState<DayChoice>("today");
  const today = useTodaySeries();
  const { history, loading } = useCycleHistory();

  const day = choice === "today" ? currentDay : choice;
  const phase = day === null ? undefined : phaseForDay(day);

  const data = useMemo(() => {
    if (choice === "today") return today.points;
    return history.find((h) => h.day === choice)?.points ?? [];
  }, [choice, today.points, history]);

  const ready = choice === "today" ? today.ready : !loading;
  const empty = ready && data.length === 0;

  return (
    <section aria-labelledby="charts-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id="charts-heading" className="text-lg font-semibold">
          {choice === "today" ? "Today" : `Day ${choice}`}
          {phase && (
            <span className="ml-3 text-sm font-normal text-muted">
              target {phase.temperature.min}-{phase.temperature.max} °C, {phase.humidity.min}-{phase.humidity.max} %
            </span>
          )}
        </h2>
        <Link href="/graphs" className="flex min-h-10 items-center gap-1.5 text-sm font-medium text-brand hover:underline">
          See More Charts <Icon as={ArrowRight} size="sm" />
        </Link>
      </div>

      <DaySelector value={choice} onChange={setChoice} days={history.map((h) => h.day)} currentDay={currentDay} />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Temperature Comparison</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <ChartLegend lines={TEMPERATURE_LINES} band={phase ? "Target" : undefined} />
            {!ready ? <ChartSkeleton /> : empty ? <ChartEmpty /> : (
              <SeriesChart data={data} lines={TEMPERATURE_LINES} unit="°C" band={phase?.temperature} ariaLabel="Temperature over time, MLX90640 and DHT11" />
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Humidity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <ChartLegend lines={HUMIDITY_LINES} band={phase ? "Target" : undefined} />
            {!ready ? <ChartSkeleton /> : empty ? <ChartEmpty /> : (
              <SeriesChart data={data} lines={HUMIDITY_LINES} unit="%" band={phase?.humidity} ariaLabel="Humidity over time, DHT11" />
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function ChartSkeleton() {
  return <div className="h-[300px] animate-pulse rounded-md bg-surface-2" aria-label="Loading chart" role="status" />;
}

function ChartEmpty() {
  return (
    <div className="grid h-[300px] place-items-center rounded-md border border-dashed border-border text-sm text-muted">
      No readings stored for this day yet.
    </div>
  );
}
