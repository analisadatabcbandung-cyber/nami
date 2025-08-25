import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useSpeechRecognition } from "@/hooks/use-speech-recognition";
import { Home, Fuel, Phone, Clock, X } from "lucide-react";

interface VoicePanelProps {
  onClose: () => void;
}

export default function VoicePanel({ onClose }: VoicePanelProps) {
  const [recognizedText, setRecognizedText] = useState("Listening...");
  const { isListening, startListening, stopListening } = useSpeechRecognition({
    onResult: setRecognizedText,
  });

  const executeCommandMutation = useMutation({
    mutationFn: async (command: string) => {
      const response = await apiRequest("POST", "/api/voice-command", { command });
      return response.json();
    },
    onSuccess: (data) => {
      setRecognizedText(data.command.response);
      setTimeout(() => {
        onClose();
      }, 2000);
    },
  });

  const handleQuickCommand = (command: string) => {
    setRecognizedText(`"${command}"`);
    executeCommandMutation.mutate(command);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50" data-testid="voice-panel">
      <div className="absolute bottom-0 left-0 right-0 bg-pilot-dark rounded-t-3xl p-6 animate-slide-up">
        <div className="text-center mb-6">
          <h3 className="text-xl font-semibold mb-2">Voice Command</h3>
          <div className="text-pilot-gray">Say something like "Navigate to home" or "What's my ETA?"</div>
        </div>
        
        {/* Voice Waveform Animation */}
        <div className="flex justify-center items-center space-x-1 mb-6 h-16" data-testid="voice-waveform">
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className={`w-1 bg-pilot-blue wave-bar ${isListening ? '' : 'opacity-50'}`}
              style={{
                height: isListening ? `${Math.random() * 40 + 16}px` : '16px',
                animationDelay: `${i * 0.1}s`
              }}
            />
          ))}
        </div>
        
        {/* Recognized Text */}
        <div className="bg-pilot-dark border border-pilot-gray rounded-xl p-4 mb-4" data-testid="recognized-text-container">
          <div className="text-center text-pilot-gray" data-testid="recognized-text">
            {recognizedText}
          </div>
        </div>
        
        {/* Quick Commands */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button 
            className="bg-pilot-dark border border-pilot-gray rounded-xl p-3 text-sm hover:border-pilot-blue transition-colors" 
            onClick={() => handleQuickCommand('navigate home')}
            data-testid="button-navigate-home"
          >
            <Home className="w-4 h-4 mr-2 inline" />Navigate Home
          </button>
          <button 
            className="bg-pilot-dark border border-pilot-gray rounded-xl p-3 text-sm hover:border-pilot-blue transition-colors" 
            onClick={() => handleQuickCommand('find gas station')}
            data-testid="button-find-gas"
          >
            <Fuel className="w-4 h-4 mr-2 inline" />Find Gas Station
          </button>
          <button 
            className="bg-pilot-dark border border-pilot-gray rounded-xl p-3 text-sm hover:border-pilot-blue transition-colors" 
            onClick={() => handleQuickCommand('call emergency')}
            data-testid="button-emergency"
          >
            <Phone className="w-4 h-4 mr-2 inline" />Emergency Call
          </button>
          <button 
            className="bg-pilot-dark border border-pilot-gray rounded-xl p-3 text-sm hover:border-pilot-blue transition-colors" 
            onClick={() => handleQuickCommand('what is my eta')}
            data-testid="button-check-eta"
          >
            <Clock className="w-4 h-4 mr-2 inline" />Check ETA
          </button>
        </div>
        
        <div className="flex space-x-3">
          <button 
            className="flex-1 bg-pilot-gray bg-opacity-20 rounded-xl p-3 text-pilot-gray" 
            onClick={onClose}
            data-testid="button-cancel-voice"
          >
            Cancel
          </button>
          <button 
            className={`flex-1 rounded-xl p-3 text-white ${isListening ? 'bg-pilot-red' : 'bg-pilot-blue'}`} 
            onClick={isListening ? stopListening : startListening}
            disabled={executeCommandMutation.isPending}
            data-testid="button-toggle-listening"
          >
            <span className="mr-2">{isListening ? <X className="w-4 h-4 inline" /> : '🎤'}</span>
            {isListening ? 'Stop Listening' : 'Start Listening'}
          </button>
        </div>
      </div>
    </div>
  );
}
