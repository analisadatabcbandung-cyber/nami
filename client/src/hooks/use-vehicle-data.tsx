import { useQuery } from "@tanstack/react-query";
import { type VehicleData } from "@shared/schema";

export function useVehicleData() {
  return useQuery<VehicleData>({
    queryKey: ["/api/vehicle"],
    refetchInterval: 1000, // Update every second for real-time data
  });
}
