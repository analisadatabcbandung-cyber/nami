import { type VehicleData } from "@shared/schema";

interface SpeedDisplayProps {
  vehicleData?: VehicleData;
}

export default function SpeedDisplay({ vehicleData }: SpeedDisplayProps) {
  return (
    <div className="absolute top-1/3 left-8 z-20" data-testid="speed-display">
      <div className="text-center">
        <div className="text-6xl font-mono font-bold text-white" data-testid="current-speed">
          {vehicleData?.speed || 27}
        </div>
        <div className="text-lg text-pilot-gray font-medium">mph</div>
      </div>
    </div>
  );
}
