import { useState } from "react";
import { X, Check } from "lucide-react";

interface SettingsPanelProps {
  onClose: () => void;
}

interface SettingOption {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

export default function SettingsPanel({ onClose }: SettingsPanelProps) {
  const [settings, setSettings] = useState<SettingOption[]>([
    {
      id: "lane-change",
      title: "Lane Change Assist",
      description: "Automatic lane changes with signal",
      enabled: true,
    },
    {
      id: "voice-commands",
      title: "Voice Commands",
      description: "Hands-free control via speech",
      enabled: true,
    },
    {
      id: "ai-assistant",
      title: "AI Assistant",
      description: "Conversational driving assistance",
      enabled: true,
    },
    {
      id: "experimental",
      title: "Experimental Mode",
      description: "Access latest AI features",
      enabled: false,
    },
  ]);

  const toggleSetting = (id: string) => {
    setSettings(prev =>
      prev.map(setting =>
        setting.id === id ? { ...setting, enabled: !setting.enabled } : setting
      )
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50" data-testid="settings-panel">
      <div className="absolute bottom-0 left-0 right-0 bg-pilot-dark rounded-t-3xl p-6 animate-slide-up">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold">OpenPilot Settings</h3>
          <button onClick={onClose} className="text-pilot-gray hover:text-white" data-testid="button-close-settings">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        {/* System Status */}
        <div className="bg-pilot-dark border border-pilot-green rounded-xl p-4 mb-4" data-testid="system-status">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">System Status</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-pilot-green rounded-full animate-pulse" />
              <span className="text-sm text-pilot-green">Engaged</span>
            </div>
          </div>
          <div className="text-xs text-pilot-gray">All systems operational - Driver monitoring active</div>
        </div>
        
        {/* Settings Options */}
        <div className="space-y-3">
          {settings.map((setting) => (
            <div key={setting.id} className="flex items-center justify-between p-3 bg-pilot-gray bg-opacity-10 rounded-xl">
              <div>
                <div className="font-medium">{setting.title}</div>
                <div className="text-xs text-pilot-gray">{setting.description}</div>
              </div>
              <button
                onClick={() => toggleSetting(setting.id)}
                className={`w-12 h-6 rounded-full relative transition-colors ${
                  setting.enabled ? 'bg-pilot-green' : 'bg-pilot-gray'
                }`}
                data-testid={`toggle-${setting.id}`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${
                    setting.enabled ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-6 text-center" data-testid="version-info">
          <div className="text-xs text-pilot-gray">OpenPilot v0.9.9 • comma 3X Device</div>
        </div>
      </div>
    </div>
  );
}
