"use client";

import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BODY_TEMPERATURE } from "@/lib/cycle/targets";

const MIN = 35;
const MAX = 45;

interface BodyTempCardProps {
  bodyTemp: number | null;
}

/** Average body temperature from the MLX90640 against the cold and heat stress limits. */
export function BodyTempCard({ bodyTemp }: BodyTempCardProps) {
  const cold = bodyTemp !== null && bodyTemp < BODY_TEMPERATURE.coldBelow;
  const heat = bodyTemp !== null && bodyTemp > BODY_TEMPERATURE.heatAbove;
  const pos = bodyTemp === null ? 0 : Math.min(100, Math.max(0, ((bodyTemp - MIN) / (MAX - MIN)) * 100));
  const left = ((BODY_TEMPERATURE.coldBelow - MIN) / (MAX - MIN)) * 100;
  const right = ((BODY_TEMPERATURE.heatAbove - MIN) / (MAX - MIN)) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          MLX90640 <span className="font-normal text-muted">Average Body Temp</span>
        </CardTitle>
        <Badge tone={cold ? "cold" : heat ? "danger" : bodyTemp === null ? "neutral" : "ok"}>
          {cold ? "Cold Stress" : heat ? "Heat Stress" : bodyTemp === null ? "No reading" : "Normal"}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-4xl font-semibold tabular-nums">
          {bodyTemp === null ? "--" : bodyTemp.toFixed(1)}
          <span className="ml-1 text-lg font-normal text-muted">°C</span>
        </p>
        <div
          role="meter"
          aria-label="Average body temperature"
          aria-valuemin={MIN}
          aria-valuemax={MAX}
          aria-valuenow={bodyTemp ?? undefined}
          className="relative h-2.5 rounded-sm"
        >
          <div className="absolute inset-y-0 left-0 rounded-l-sm bg-cold/50" style={{ width: `${left}%` }} />
          <div className="absolute inset-y-0 bg-ok/50" style={{ left: `${left}%`, width: `${right - left}%` }} />
          <div className="absolute inset-y-0 right-0 rounded-r-sm bg-danger/50" style={{ left: `${right}%` }} />
          {bodyTemp !== null && (
            <motion.div
              className="absolute top-1/2 h-5 w-1 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-foreground"
              initial={false}
              animate={{ left: `${pos}%` }}
              transition={{ type: "spring", stiffness: 70, damping: 18 }}
            />
          )}
        </div>
        <div className="flex justify-between font-mono text-xs text-muted">
          <span>Below {BODY_TEMPERATURE.coldBelow} Cold Stress</span>
          <span>Above {BODY_TEMPERATURE.heatAbove} Heat Stress</span>
        </div>
      </CardContent>
    </Card>
  );
}
