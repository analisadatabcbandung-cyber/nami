import { type VehicleData } from "@shared/schema";
import { ArrowRight } from "lucide-react";

interface NavigationOverlayProps {
  vehicleData?: VehicleData;
}

export default function NavigationOverlay({ vehicleData }: NavigationOverlayProps) {
  return (
    <div className="bg-pilot-dark bg-opacity-90 rounded-xl p-3 text-right" data-testid="navigation-overlay">
      <div className="flex items-center space-x-2">
        <ArrowRight className="text-white w-5 h-5" />
        <div>
          <div className="text-sm font-semibold" data-testid="navigation-distance">0.5 mi</div>
          <div className="text-xs text-pilot-gray" data-testid="navigation-street">Cabrillo Road</div>
        </div>
      </div>
    </div>
  );
}
