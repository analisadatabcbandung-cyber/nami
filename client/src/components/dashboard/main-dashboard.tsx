import { type VehicleData } from "@shared/schema";
import SpeedDisplay from "./speed-display";
import NavigationOverlay from "./navigation-overlay";
import { Settings, Mic, MessageCircle, Eye, Camera, Bluetooth } from "lucide-react";

interface MainDashboardProps {
  vehicleData?: VehicleData;
  onToggleVoice: () => void;
  onToggleAI: () => void;
  onToggleSettings: () => void;
  onToggleCamera: () => void;
  onToggleBluetooth: () => void;
}

export default function MainDashboard({ 
  vehicleData, 
  onToggleVoice, 
  onToggleAI, 
  onToggleSettings,
  onToggleCamera,
  onToggleBluetooth
}: MainDashboardProps) {
  const isOverSpeedLimit = vehicleData && vehicleData.speed > vehicleData.speedLimit;
  const borderColor = isOverSpeedLimit ? "border-pilot-orange" : "border-pilot-green";

  return (
    <div className="relative w-full h-screen">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
        }}
        data-testid="background-image"
      />
      
      {/* Engagement Border */}
      <div 
        className={`absolute inset-0 border-4 ${borderColor} ${vehicleData?.isEngaged ? 'animate-pulse-green' : ''} pointer-events-none`}
        data-testid="engagement-border"
      />
      
      {/* Top Status Bar */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4" data-testid="top-status-bar">
        <div className="flex justify-between items-center">
          {/* Speed Limit & Max Speed */}
          <div className="flex items-center space-x-3">
            <div className="bg-white text-black rounded-lg p-2 text-center font-mono" data-testid="speed-limit-display">
              <div className="text-xs font-bold">SPEED</div>
              <div className="text-xs font-bold">LIMIT</div>
              <div className="text-2xl font-bold">{vehicleData?.speedLimit || 30}</div>
            </div>
            <div className="bg-pilot-dark bg-opacity-80 text-white rounded-lg p-2 text-center font-mono" data-testid="max-speed-display">
              <div className="text-xs text-pilot-gray">MAX</div>
              <div className="text-xl font-bold">{Math.min(vehicleData?.speed || 27, vehicleData?.speedLimit || 30)}</div>
            </div>
          </div>
          
          {/* Navigation Info */}
          <NavigationOverlay vehicleData={vehicleData} />
        </div>
      </div>
      
      {/* Main Speed Display */}
      <SpeedDisplay vehicleData={vehicleData} />
      
      {/* Lane Visualization Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none" data-testid="lane-visualization">
        {/* Left Lane Line */}
        <div className="absolute left-1/4 top-1/2 w-1 h-32 bg-pilot-green opacity-80 transform -translate-y-1/2" />
        {/* Right Lane Line */}
        <div className="absolute right-1/4 top-1/2 w-1 h-32 bg-pilot-green opacity-80 transform -translate-y-1/2" />
        {/* Path Line */}
        <div className="absolute left-1/2 top-1/3 w-2 h-48 bg-pilot-blue opacity-90 transform -translate-x-1/2 rounded-full" />
      </div>
      
      {/* Bottom Navigation */}
      <div className="absolute bottom-4 left-4 right-4 z-20" data-testid="bottom-navigation">
        <div className="bg-pilot-dark bg-opacity-90 rounded-xl p-4">
          <div className="flex justify-between items-center text-sm">
            <div className="text-pilot-gray" data-testid="current-time">11:00am</div>
            <div className="text-pilot-green font-semibold" data-testid="travel-time">1 min</div>
            <div className="text-white" data-testid="distance-remaining">{vehicleData?.navigationDistance || "0.8 mi"}</div>
          </div>
        </div>
      </div>
      
      {/* Control Buttons */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20" data-testid="control-buttons">
        <div className="flex space-x-3">
          {/* Settings Button */}
          <button 
            className="bg-pilot-dark bg-opacity-90 p-3 rounded-full border border-pilot-gray hover:border-pilot-green transition-colors" 
            onClick={onToggleSettings}
            data-testid="button-settings"
          >
            <Settings className="text-pilot-gray w-5 h-5" />
          </button>
          
          {/* Camera Button */}
          <button 
            className="bg-pilot-orange p-3 rounded-full hover:bg-opacity-80 transition-colors" 
            onClick={onToggleCamera}
            data-testid="button-camera"
          >
            <Camera className="text-white w-5 h-5" />
          </button>
          
          {/* Voice Command Button */}
          <button 
            className="bg-pilot-blue p-4 rounded-full hover:bg-opacity-80 transition-all" 
            onClick={onToggleVoice}
            data-testid="button-voice"
          >
            <Mic className="text-white w-6 h-6" />
          </button>
          
          {/* AI Chat Button */}
          <button 
            className="bg-pilot-green p-3 rounded-full hover:bg-opacity-80 transition-colors" 
            onClick={onToggleAI}
            data-testid="button-ai-chat"
          >
            <MessageCircle className="text-white w-5 h-5" />
          </button>
          
          {/* Bluetooth Setup Button */}
          <button 
            className="bg-pilot-dark bg-opacity-90 p-3 rounded-full border border-pilot-blue hover:border-pilot-green transition-colors" 
            onClick={onToggleBluetooth}
            data-testid="button-bluetooth"
          >
            <Bluetooth className="text-pilot-blue w-5 h-5" />
          </button>
        </div>
      </div>
      
      {/* Driver Monitoring Status */}
      <div className="absolute top-4 right-4 z-20" data-testid="driver-monitoring">
        <div className="bg-pilot-dark bg-opacity-90 rounded-full p-2">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full animate-pulse ${vehicleData?.driverAttentive ? 'bg-pilot-green' : 'bg-pilot-red'}`} />
            <Eye className={`w-4 h-4 ${vehicleData?.driverAttentive ? 'text-pilot-green' : 'text-pilot-red'}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
