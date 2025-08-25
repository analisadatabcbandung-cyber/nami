import { useState, useRef, useEffect } from "react";
import { X, Camera, CameraOff } from "lucide-react";

interface CameraPanelProps {
  onClose: () => void;
}

export default function CameraPanel({ onClose }: CameraPanelProps) {
  const [isActive, setIsActive] = useState(false);
  const [hasPermission, setHasPermission] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsActive(true);
        setHasPermission(true);
      }
    } catch (err) {
      setError("Camera access denied or not available");
      console.error("Camera error:", err);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsActive(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50" data-testid="camera-panel">
      <div className="absolute bottom-0 left-0 right-0 bg-pilot-dark rounded-t-3xl p-6 animate-slide-up">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Road Camera</h3>
          <button 
            onClick={onClose} 
            className="text-pilot-gray hover:text-white"
            data-testid="button-close-camera"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        {/* Camera Feed */}
        <div className="bg-black rounded-xl overflow-hidden mb-4" data-testid="camera-feed">
          {isActive ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-48 object-cover"
              data-testid="video-stream"
            />
          ) : (
            <div className="w-full h-48 flex items-center justify-center bg-pilot-gray bg-opacity-20">
              <div className="text-center">
                <Camera className="w-12 h-12 text-pilot-gray mx-auto mb-2" />
                <div className="text-pilot-gray">Camera is off</div>
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className="error-state mb-4" data-testid="camera-error">
            {error}
          </div>
        )}

        {/* Camera Controls */}
        <div className="flex space-x-3">
          <button 
            className="flex-1 bg-pilot-gray bg-opacity-20 rounded-xl p-3 text-pilot-gray" 
            onClick={onClose}
            data-testid="button-cancel-camera"
          >
            Close
          </button>
          <button 
            className={`flex-1 rounded-xl p-3 text-white flex items-center justify-center space-x-2 ${
              isActive ? 'bg-pilot-red' : 'bg-pilot-green'
            }`} 
            onClick={isActive ? stopCamera : startCamera}
            data-testid="button-toggle-camera"
          >
            {isActive ? <CameraOff className="w-5 h-5" /> : <Camera className="w-5 h-5" />}
            <span>{isActive ? 'Stop Camera' : 'Start Camera'}</span>
          </button>
        </div>

        {!hasPermission && !error && (
          <div className="mt-3 text-sm text-pilot-gray text-center">
            Click "Start Camera" to enable road monitoring
          </div>
        )}
      </div>
    </div>
  );
}