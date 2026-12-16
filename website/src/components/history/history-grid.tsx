"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Segmented } from "@/components/ui/segmented";
import { ChartLegend } from "@/components/charts/chart-legend";
import { HUMIDITY_LINES, TEMPERATURE_LINES } from "@/components/charts/lines";
import { SeriesChart } from "@/components/charts/series-chart-lazy";
import { useCycleHistory } from "@/hooks/use-cycle-history";
import { phaseForDay } from "@/lib/cycle/targets";

type Metric = "temperature" | "humidity";

/** One small chart per day of the cycle, with that day's target band. */
export function HistoryGrid() {
  const { history, loading } = useCycleHistory();
  const [metric, setMetric] = useState<Metric>("temperature");
  const lines = metric === "temperature" ? TEMPERATURE_LINES : HUMIDITY_LINES;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">{metric === "temperature" ? "Temperature Charts" : "Humidity Charts"}</h1>
        <Segmented
          label="Chart type"
          value={metric}
          onValueChange={setMetric}
          options={[
            { value: "temperature", label: "Temperature" },
            { value: "humidity", label: "Humidity" },
          ]}
        />
      </div>
      <ChartLegend lines={lines} band="Target for the day" />

      {loading ? (
        <GridSkeleton />
      ) : history.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border p-10 text-center text-muted">No chart data has been stored yet.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {history.map(({ day, points }) => {
            const phase = phaseForDay(day);
            return (
              <li key={day}>
                <Card>
                  <CardHeader>
                    <CardTitle>Day {day}</CardTitle>
                    <span className="font-mono text-xs text-muted">
                      {metric === "temperature" ? `${phase.temperature.min}-${phase.temperature.max} °C` : `${phase.humidity.min}-${phase.humidity.max} %`}
                    </span>
                  </CardHeader>
                  <CardContent className="pt-3">
                    <SeriesChart
                      compact
                      height={180}
                      data={points}
                      lines={lines}
                      unit={metric === "temperature" ? "°C" : "%"}
                      band={metric === "temperature" ? phase.temperature : phase.humidity}
                      ariaLabel={`Day ${day} ${metric} over time`}
                    />
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" role="status" aria-label="Loading charts">
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="h-[264px] animate-pulse rounded-lg bg-surface" />
      ))}
    </div>
  );
}
