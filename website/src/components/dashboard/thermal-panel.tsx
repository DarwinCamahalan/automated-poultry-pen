"use client";

import { AnimatePresence, motion } from "motion/react";
import { History, ImageOff, Loader2 } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Segmented } from "@/components/ui/segmented";
import { useThermalImage } from "@/hooks/use-thermal-image";
import { PALETTES, useThermalPalette } from "@/hooks/use-thermal-palette";

/** Latest MLX90640 thermal frame, refreshed every couple of seconds, with the colour map control. */
export function ThermalPanel() {
  const { url, failed, recorded } = useThermalImage();
  const { selected, changing, select } = useThermalPalette();

  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="flex-wrap">
        <CardTitle>
          MLX90640 <span className="font-normal text-muted">Thermal image</span>
        </CardTitle>
        {/* The recovered frame is a picture, so it cannot be recoloured. Offering the control over
            it would pretend to do something and would still send a command to the pen. */}
        {!recorded && (
          <Segmented
            label="Thermal colour map"
            value={String(selected ?? 1)}
            onValueChange={(v) => select(Number(v))}
            options={PALETTES.map((p) => ({ value: String(p.id), label: p.label }))}
          />
        )}
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        {/* A recovered frame is a fixed-size picture, so the box hugs it. Keeping the tall live
            box around it letterboxed the frame into a band with dark space above and below. The
            width is capped as well: the frame is 256 pixels across, all the detail that survived,
            and stretching it the full width of the panel turns the chicks into smears. */}
        <div
          className={
            recorded
              ? "relative mx-auto aspect-[4/3] w-full max-w-[520px] overflow-hidden rounded-md bg-background"
              : "relative aspect-[4/3] w-full overflow-hidden rounded-md bg-background lg:aspect-auto lg:min-h-[420px] lg:flex-1"
          }
        >
          {url && !failed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={url} alt="Latest thermal camera frame of the pen" className="size-full object-contain" />
          ) : (
            <div className="grid size-full place-items-center text-sm text-muted">
              {failed ? (
                <span className="flex max-w-xs flex-col items-center gap-2 px-6 text-center">
                  <Icon as={ImageOff} />
                  No thermal frame available. Cloud Storage for Firebase no longer serves stored files on this
                  project&rsquo;s no-cost plan.
                </span>
              ) : (
                <Icon as={Loader2} className="animate-spin" aria-label="Loading thermal frame" />
              )}
            </div>
          )}
          {/* A pulsing Live badge over a panel that has just said it has no frame reads as a fault
              in the page, so it only appears while a frame is actually being served. */}
          {url && !failed && (
            <span className="absolute left-3 top-3 flex items-center gap-2 rounded-md bg-black/65 px-2 py-1 font-mono text-xs font-semibold uppercase text-white">
              {recorded ? (
                /* Never Live over a recovered frame: the pen took it in May 2023. */
                <>
                  <Icon as={History} className="size-3" /> Recorded
                </>
              ) : (
                <>
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-2 animate-pulse-ring rounded-full bg-red-400" />
                    <span className="relative inline-flex size-2 rounded-full bg-red-500" />
                  </span>
                  Live
                </>
              )}
            </span>
          )}
          <AnimatePresence>
            {changing && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                role="status"
                className="absolute inset-x-3 bottom-3 rounded-md bg-black/80 px-3 py-2 text-sm text-white"
              >
                Changing Color. It will take time, please wait...
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {recorded && (
          <p className="text-sm text-muted">
            Day 14 of the recorded cycle, 04:56 AM. The chicks are the red shapes, the bedding is
            the blue. Cloud Storage for Firebase no longer serves this project&rsquo;s stored files,
            so the frame is a copy kept with the app.
          </p>
        )}
        <dl className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
          <div className="flex gap-2">
            <dt className="text-muted">Detected Chicks:</dt>
            <dd className="font-semibold text-danger">RED</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-muted">Ambient Temperature:</dt>
            <dd className="font-semibold">Dark Blue to White</dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
