import { useState, useEffect } from "react";
import MainDashboard from "@/components/dashboard/main-dashboard";
import VoicePanel from "@/components/dashboard/voice-panel";
import AIChat from "@/components/dashboard/ai-chat";
import SettingsPanel from "@/components/dashboard/settings-panel";
import CameraPanel from "@/components/dashboard/camera-panel";
import BluetoothSetup from "@/components/dashboard/bluetooth-setup";
import { useVehicleData } from "@/hooks/use-vehicle-data";

export default function Dashboard() {
  const [showVoicePanel, setShowVoicePanel] = useState(false);
  const [showAIChat, setShowAIChat] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [showBluetooth, setShowBluetooth] = useState(false);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  
  const { data: vehicleData } = useVehicleData();

  useEffect(() => {
    // PWA installation prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setShowInstallPrompt(true);
      (window as any).deferredPrompt = e;
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    
    // Set page title for PWA
    document.title = "OpenPilot AI - Advanced Driver Assistance";
    
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallPWA = async () => {
    const deferredPrompt = (window as any).deferredPrompt;
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      (window as any).deferredPrompt = null;
      setShowInstallPrompt(false);
    }
  };

  return (
    <div className="relative w-full h-screen bg-pilot-dark text-white overflow-hidden" data-testid="dashboard-container">
      <MainDashboard
        vehicleData={vehicleData}
        onToggleVoice={() => setShowVoicePanel(!showVoicePanel)}
        onToggleAI={() => setShowAIChat(!showAIChat)}
        onToggleSettings={() => setShowSettings(!showSettings)}
        onToggleCamera={() => setShowCamera(!showCamera)}
        onToggleBluetooth={() => setShowBluetooth(!showBluetooth)}
      />
      
      {showVoicePanel && (
        <VoicePanel onClose={() => setShowVoicePanel(false)} />
      )}
      
      {showAIChat && (
        <AIChat onClose={() => setShowAIChat(false)} />
      )}
      
      {showSettings && (
        <SettingsPanel onClose={() => setShowSettings(false)} />
      )}
      
      {showCamera && (
        <CameraPanel onClose={() => setShowCamera(false)} />
      )}
      
      {showBluetooth && (
        <BluetoothSetup onClose={() => setShowBluetooth(false)} />
      )}
      
      {showInstallPrompt && (
        <div className="fixed top-4 left-4 right-4 bg-pilot-green rounded-xl p-4 z-50" data-testid="install-prompt">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold">Install OpenPilot AI</div>
              <div className="text-sm opacity-90">Add to home screen for full experience</div>
            </div>
            <div className="flex space-x-2">
              <button 
                className="bg-white bg-opacity-20 rounded-lg px-3 py-1 text-sm" 
                onClick={() => setShowInstallPrompt(false)}
                data-testid="button-dismiss-install"
              >
                Later
              </button>
              <button 
                className="bg-white text-pilot-green rounded-lg px-3 py-1 text-sm font-medium" 
                onClick={handleInstallPWA}
                data-testid="button-install-pwa"
              >
                Install
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
