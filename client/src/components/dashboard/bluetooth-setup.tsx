import { useState } from "react";
import { X, Bluetooth, CheckCircle, Circle, Smartphone, Car, Wifi } from "lucide-react";

interface BluetoothSetupProps {
  onClose: () => void;
}

interface SetupStep {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

export default function BluetoothSetup({ onClose }: BluetoothSetupProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'connecting' | 'connected' | 'failed'>('idle');
  
  const [steps, setSteps] = useState<SetupStep[]>([
    {
      id: 1,
      title: "Enable Bluetooth",
      description: "Make sure Bluetooth is enabled on your phone",
      completed: false
    },
    {
      id: 2,
      title: "Car Setup",
      description: "Put your car's system in pairing mode",
      completed: false
    },
    {
      id: 3,
      title: "Connect Device",
      description: "Pair your phone with the car",
      completed: false
    },
    {
      id: 4,
      title: "Test Connection",
      description: "Verify OpenPilot connection",
      completed: false
    }
  ]);

  const completeStep = (stepId: number) => {
    setSteps(prev => prev.map(step => 
      step.id === stepId ? { ...step, completed: true } : step
    ));
    if (stepId < 4) {
      setCurrentStep(stepId + 1);
    }
  };

  const handleBluetoothConnect = async () => {
    setIsConnecting(true);
    setConnectionStatus('connecting');
    
    try {
      // Mock Bluetooth connection process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setConnectionStatus('connected');
      completeStep(4);
      
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (error) {
      setConnectionStatus('failed');
    } finally {
      setIsConnecting(false);
    }
  };

  const getStepInstructions = (stepId: number) => {
    switch (stepId) {
      case 1:
        return (
          <div className="space-y-3">
            <div className="flex items-center space-x-3 text-sm">
              <Smartphone className="w-5 h-5 text-pilot-blue" />
              <span>Go to Settings → Bluetooth on your phone</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <Wifi className="w-5 h-5 text-pilot-blue" />
              <span>Turn on Bluetooth if it's disabled</span>
            </div>
            <button 
              className="w-full bg-pilot-blue rounded-xl p-3 text-white"
              onClick={() => completeStep(1)}
              data-testid="button-complete-step-1"
            >
              Bluetooth is On
            </button>
          </div>
        );
      case 2:
        return (
          <div className="space-y-3">
            <div className="flex items-center space-x-3 text-sm">
              <Car className="w-5 h-5 text-pilot-blue" />
              <span>Turn on your car and navigate to Settings</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <Bluetooth className="w-5 h-5 text-pilot-blue" />
              <span>Enable "Discoverable" or "Pairing Mode"</span>
            </div>
            <button 
              className="w-full bg-pilot-blue rounded-xl p-3 text-white"
              onClick={() => completeStep(2)}
              data-testid="button-complete-step-2"
            >
              Car is Ready
            </button>
          </div>
        );
      case 3:
        return (
          <div className="space-y-3">
            <div className="text-sm text-pilot-gray">
              Look for your car's name in the available devices list on your phone. It might appear as:
            </div>
            <div className="bg-pilot-dark border border-pilot-gray rounded-lg p-3 space-y-2">
              <div className="text-sm">• Honda/Toyota Infotainment</div>
              <div className="text-sm">• Car Audio System</div>
              <div className="text-sm">• [Your Car Model]</div>
            </div>
            <button 
              className="w-full bg-pilot-blue rounded-xl p-3 text-white"
              onClick={() => completeStep(3)}
              data-testid="button-complete-step-3"
            >
              Device Paired
            </button>
          </div>
        );
      case 4:
        return (
          <div className="space-y-3">
            <div className="text-sm text-pilot-gray">
              Now let's test the OpenPilot connection with your car's system:
            </div>
            <button 
              className={`w-full rounded-xl p-3 text-white flex items-center justify-center space-x-2 ${
                connectionStatus === 'connecting' ? 'bg-pilot-orange' : 
                connectionStatus === 'connected' ? 'bg-pilot-green' :
                connectionStatus === 'failed' ? 'bg-pilot-red' : 'bg-pilot-blue'
              }`}
              onClick={handleBluetoothConnect}
              disabled={isConnecting || connectionStatus === 'connected'}
              data-testid="button-test-connection"
            >
              {connectionStatus === 'connecting' && <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />}
              {connectionStatus === 'connected' && <CheckCircle className="w-5 h-5" />}
              <span>
                {connectionStatus === 'connecting' ? 'Testing Connection...' :
                 connectionStatus === 'connected' ? 'Connected!' :
                 connectionStatus === 'failed' ? 'Connection Failed' : 'Test Connection'}
              </span>
            </button>
            {connectionStatus === 'failed' && (
              <div className="error-state text-sm">
                Connection failed. Please check your car's Bluetooth settings and try again.
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50" data-testid="bluetooth-setup">
      <div className="absolute bottom-0 left-0 right-0 bg-pilot-dark rounded-t-3xl p-6 animate-slide-up max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold">Bluetooth Setup</h3>
          <button 
            onClick={onClose} 
            className="text-pilot-gray hover:text-white"
            data-testid="button-close-bluetooth"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        {/* Progress Steps */}
        <div className="mb-6" data-testid="setup-progress">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step.completed ? 'bg-pilot-green' : 
                  step.id === currentStep ? 'bg-pilot-blue' : 'bg-pilot-gray'
                }`}>
                  {step.completed ? (
                    <CheckCircle className="w-5 h-5 text-white" />
                  ) : (
                    <span className="text-sm text-white">{step.id}</span>
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-8 h-1 mx-2 ${
                    step.completed ? 'bg-pilot-green' : 'bg-pilot-gray'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Current Step */}
        <div className="mb-6" data-testid="current-step">
          <div className="bg-pilot-gray bg-opacity-20 rounded-xl p-4">
            <div className="flex items-center space-x-3 mb-3">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                currentStep <= 4 ? 'bg-pilot-blue' : 'bg-pilot-green'
              }`}>
                <span className="text-sm text-white">{currentStep}</span>
              </div>
              <h4 className="font-semibold">{steps[currentStep - 1]?.title}</h4>
            </div>
            <p className="text-pilot-gray text-sm mb-4">{steps[currentStep - 1]?.description}</p>
            
            {getStepInstructions(currentStep)}
          </div>
        </div>

        {/* Skip Option */}
        <div className="text-center">
          <button 
            className="text-pilot-gray text-sm hover:text-white"
            onClick={onClose}
            data-testid="button-skip-setup"
          >
            Skip setup for now
          </button>
        </div>
      </div>
    </div>
  );
}