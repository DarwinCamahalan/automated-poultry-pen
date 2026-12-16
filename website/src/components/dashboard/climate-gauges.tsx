"use client";

import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { phaseForDay, type Range } from "@/lib/cycle/targets";
import { Gauge, type GaugeTone } from "./gauge";

interface ClimateGaugesProps {
  day: number | null;
  temperature: number | null;
  humidity: number | null;
  /** True when these values come from the recorded cycle rather than a live sensor. */
  recorded?: boolean;
}

interface Verdict {
  tone: GaugeTone;
  badge: BadgeTone;
  text: string;
}

/** LOW and HIGH are the words the original site used for out-of-range humidity. */
function judge(value: number | null, band: Range | null, belowTone: GaugeTone, aboveTone: GaugeTone): Verdict {
  if (value === null || !band) return { tone: "idle", badge: "neutral", text: "No reading" };
  if (value < band.min) return { tone: belowTone, badge: belowTone === "cold" ? "cold" : "danger", text: "Low" };
  if (value > band.max) return { tone: aboveTone, badge: "danger", text: "High" };
  return { tone: "ok", badge: "ok", text: "In range" };
}

export function ClimateGauges({ day, temperature, humidity, recorded = false }: ClimateGaugesProps) {
  const phase = day === null ? null : phaseForDay(day);
  const tempVerdict = judge(temperature, phase?.temperature ?? null, "cold", "danger");
  const humVerdict = judge(humidity, phase?.humidity ?? null, "danger", "danger");

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>
            DHT11 <span className="font-normal text-muted">Temperature</span>
          </CardTitle>
          {recorded && <span className="font-mono text-[0.65rem] uppercase tracking-wide text-muted">recorded</span>}
          <Badge tone={tempVerdict.badge}>{tempVerdict.text}</Badge>
        </CardHeader>
        <CardContent className="pb-4 pt-1">
          <Gauge value={temperature} min={20} max={40} tickStep={1} unit="°C" band={phase?.temperature} tone={tempVerdict.tone} label="Temperature" />
          <p className="text-center font-mono text-xs text-muted">
            {phase ? `target ${phase.temperature.min} - ${phase.temperature.max} °C` : "waiting for day"}
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>
            DHT11 <span className="font-normal text-muted">Humidity</span>
          </CardTitle>
          {recorded && <span className="font-mono text-[0.65rem] uppercase tracking-wide text-muted">recorded</span>}
          <Badge tone={humVerdict.badge}>{humVerdict.text}</Badge>
        </CardHeader>
        <CardContent className="pb-4 pt-1">
          <Gauge value={humidity} min={0} max={100} tickStep={2} decimals={0} unit="%" band={phase?.humidity} tone={humVerdict.tone} label="Humidity" />
          <p className="text-center font-mono text-xs text-muted">
            {phase ? `target ${phase.humidity.min} - ${phase.humidity.max} %` : "waiting for day"}
          </p>
        </CardContent>
      </Card>
    </>
  );
}
