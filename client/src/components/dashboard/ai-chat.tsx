import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { type ChatMessage } from "@shared/schema";
import { X, Send, Bot, User } from "lucide-react";

interface AIChatProps {
  onClose: () => void;
}

export default function AIChat({ onClose }: AIChatProps) {
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  const { data: messages = [], isLoading } = useQuery<ChatMessage[]>({
    queryKey: ["/api/chat"],
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest("POST", "/api/chat", { message, isUser: true });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat"] });
      setInputText("");
    },
  });

  const handleSendMessage = () => {
    if (inputText.trim() && !sendMessageMutation.isPending) {
      sendMessageMutation.mutate(inputText.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50" data-testid="ai-chat-panel">
      <div className="absolute bottom-0 left-0 right-0 bg-pilot-dark rounded-t-3xl p-6 animate-slide-up max-h-96 overflow-hidden">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">AI Assistant</h3>
          <button onClick={onClose} className="text-pilot-gray hover:text-white" data-testid="button-close-chat">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        {/* Chat Messages */}
        <div className="space-y-3 mb-4 max-h-48 overflow-y-auto" data-testid="chat-messages">
          {isLoading ? (
            <div className="text-center text-pilot-gray">Loading messages...</div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`flex space-x-3 ${message.isUser ? 'justify-end' : ''}`}
                data-testid={`message-${message.isUser ? 'user' : 'ai'}`}
              >
                {!message.isUser && (
                  <div className="w-8 h-8 bg-pilot-green rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                
                <div 
                  className={`rounded-xl p-3 max-w-xs ${
                    message.isUser 
                      ? 'bg-pilot-blue text-white' 
                      : 'bg-pilot-gray bg-opacity-20 text-white'
                  }`}
                >
                  <div className="text-sm">{message.message}</div>
                </div>
                
                {message.isUser && (
                  <div className="w-8 h-8 bg-pilot-blue rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))
          )}
          
          {sendMessageMutation.isPending && (
            <div className="flex space-x-3 justify-end">
              <div className="bg-pilot-blue rounded-xl p-3 max-w-xs">
                <div className="text-sm">{inputText}</div>
              </div>
              <div className="w-8 h-8 bg-pilot-blue rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4" />
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
        
        {/* Message Input */}
        <div className="flex space-x-3">
          <input
            type="text"
            placeholder="Ask me anything about your drive..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 bg-pilot-dark border border-pilot-gray rounded-xl p-3 text-white placeholder-pilot-gray focus:border-pilot-green focus:outline-none"
            disabled={sendMessageMutation.isPending}
            data-testid="input-chat-message"
          />
          <button 
            className="bg-pilot-green rounded-xl p-3 text-white disabled:opacity-50" 
            onClick={handleSendMessage}
            disabled={!inputText.trim() || sendMessageMutation.isPending}
            data-testid="button-send-message"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
