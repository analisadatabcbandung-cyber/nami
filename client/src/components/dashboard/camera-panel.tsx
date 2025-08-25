import { useState, useRef, useEffect } from "react";
import { X, Camera, CameraOff, RotateCcw } from "lucide-react";

interface CameraPanelProps {
  onClose: () => void;
}

export default function CameraPanel({ onClose }: CameraPanelProps) {
  const [isActive, setIsActive] = useState(false);
  const [hasPermission, setHasPermission] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      setError(null);
      
      // Stop existing stream first
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      
      const constraints = {
        video: {
          facingMode: facingMode,
          width: { ideal: 1920, min: 1280 },
          height: { ideal: 1080, min: 720 }
        }
      };
      
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsActive(true);
        setHasPermission(true);
      }
    } catch (err: any) {
      let errorMessage = "Camera access denied or not available";
      if (err.name === 'NotAllowedError') {
        errorMessage = "Camera permission denied. Please allow camera access and try again.";
      } else if (err.name === 'NotFoundError') {
        errorMessage = "No camera found on this device.";
      } else if (err.name === 'NotReadableError') {
        errorMessage = "Camera is in use by another application.";
      }
      setError(errorMessage);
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

  const switchCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
    if (isActive) {
      stopCamera();
      setTimeout(() => {
        startCamera();
      }, 100);
    }
  };

  useEffect(() => {
    // Auto-start camera when component mounts
    startCamera();
    
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-black z-50" data-testid="camera-panel">
      {/* Full Screen Camera Feed */}
      {isActive ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
          data-testid="video-stream"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-pilot-dark">
          <div className="text-center">
            <Camera className="w-16 h-16 text-pilot-gray mx-auto mb-4" />
            <div className="text-pilot-gray text-lg mb-2">Camera View</div>
            {error && (
              <div className="text-pilot-red text-sm max-w-md mx-auto mb-4" data-testid="camera-error">
                {error}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Camera Controls Overlay */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
        <div className="flex items-center justify-between">
          {/* Close Button */}
          <button 
            onClick={onClose} 
            className="bg-black/50 p-3 rounded-full text-white hover:bg-black/70 transition-colors"
            data-testid="button-close-camera"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Center Controls */}
          <div className="flex space-x-4">
            {/* Toggle Camera */}
            <button 
              className={`p-4 rounded-full text-white flex items-center justify-center ${
                isActive ? 'bg-pilot-red' : 'bg-pilot-green'
              } hover:opacity-80 transition-opacity`} 
              onClick={isActive ? stopCamera : startCamera}
              data-testid="button-toggle-camera"
            >
              {isActive ? <CameraOff className="w-8 h-8" /> : <Camera className="w-8 h-8" />}
            </button>
          </div>

          {/* Switch Camera */}
          <button 
            onClick={switchCamera}
            className="bg-black/50 p-3 rounded-full text-white hover:bg-black/70 transition-colors"
            data-testid="button-switch-camera"
          >
            <RotateCcw className="w-6 h-6" />
          </button>
        </div>

        {/* Status Text */}
        <div className="text-center mt-4">
          {!isActive && !error && (
            <div className="text-white/80 text-sm">
              Tap camera button to start road monitoring
            </div>
          )}
          {isActive && (
            <div className="text-white/80 text-sm">
              {facingMode === 'environment' ? 'Rear Camera' : 'Front Camera'} • Road View Active
            </div>
          )}
        </div>
      </div>
    </div>
  );
}