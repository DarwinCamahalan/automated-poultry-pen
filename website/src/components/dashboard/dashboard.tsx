"use client";

import { useMemo } from "react";
import { ChartsSection } from "@/components/charts/charts-section";
import { MotionProvider } from "@/components/layout/motion-provider";
import { useConnection } from "@/hooks/use-connection";
import { useLiveReadings } from "@/hooks/use-live-readings";
import { useNow } from "@/hooks/use-now";
import { buildAlerts } from "@/lib/cycle/alerts";
import { AlertList } from "./alert-list";
import { BodyTempCard } from "./body-temp-card";
import { ClimateGauges } from "./climate-gauges";
import { DayStrip } from "./day-strip";
import { DevicesPanel } from "./devices-panel";
import { LiveBar } from "./live-bar";
import { RangesTable } from "./ranges-table";
import { ThermalPanel } from "./thermal-panel";

/**
 * Three columns like the original: day and devices on the left, the thermal image in the middle,
 * the sensors on the right. Charts sit underneath.
 */
export function Dashboard() {
  const readings = useLiveReadings();
  const connected = useConnection();
  const now = useNow(1000);

  const alerts = useMemo(
    () =>
      buildAlerts({
        day: readings.day,
        temperature: readings.temperature,
        humidity: readings.humidity,
        bodyTemp: readings.bodyTemp,
        motor: readings.motor,
        connected,
      }),
    [readings.day, readings.temperature, readings.humidity, readings.bodyTemp, readings.motor, connected],
  );

  return (
    <MotionProvider>
      <div className="space-y-6">
        <LiveBar
          connected={connected}
          lastUpdated={readings.lastUpdated}
          now={now}
          recorded={readings.source === "recorded"}
          recordedAt={readings.recordedAt}
        />
        <AlertList alerts={alerts} allClear={!readings.loading} />

        <div className="grid gap-4 lg:grid-cols-[272px_minmax(0,1fr)_312px]">
          <div className="order-1 grid content-start gap-3 lg:col-start-1 lg:row-start-1">
            <DayStrip day={readings.day} startDate={readings.startDate} />
            <DevicesPanel bulb={readings.bulb} fan={readings.fan} motor={readings.motor} />
          </div>

          <div className="order-2 grid content-start gap-4 md:grid-cols-3 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:grid-cols-1">
            <ClimateGauges day={readings.day} temperature={readings.temperature} humidity={readings.humidity} recorded={readings.source === "recorded"} />
            <BodyTempCard bodyTemp={readings.bodyTemp} />
          </div>

          <div className="order-3 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <ThermalPanel />
          </div>

          <div className="order-4 lg:col-start-1 lg:row-start-2">
            <RangesTable day={readings.day} />
          </div>
        </div>

        <ChartsSection currentDay={readings.day} />
      </div>
    </MotionProvider>
  );
}
