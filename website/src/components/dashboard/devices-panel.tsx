import { Fan, Lightbulb, PanelTopOpen } from "lucide-react";
import { DeviceCard } from "./device-card";

interface DevicesPanelProps {
  bulb: string | null;
  fan: string | null;
  motor: string | null;
}

const isOn = (status: string | null) => (status === null ? null : status !== "OFF");

export function DevicesPanel({ bulb, fan, motor }: DevicesPanelProps) {
  const motorLabel = motor === null || motor === "OFF" ? "OFF" : motor.replace(/\.$/, "");

  return (
    <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
      <DeviceCard name="Fan" icon={Fan} active={isOn(fan)} stateLabel={isOn(fan) ? "ON" : "OFF"} iconClassName="animate-fan-spin" onColour="text-cold" />
      <DeviceCard name="Motor" icon={PanelTopOpen} active={isOn(motor)} stateLabel={motorLabel} iconClassName="animate-cover-slide" onColour="text-foreground" />
      <DeviceCard name="Bulb" icon={Lightbulb} active={isOn(bulb)} stateLabel={isOn(bulb) ? "ON" : "OFF"} onColour="text-bulb" />
    </div>
  );
}
