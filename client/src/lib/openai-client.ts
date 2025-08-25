// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY || "default_key";

export async function generateAIResponse(message: string): Promise<string> {
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: "You are an AI driving assistant for an OpenPilot system. Provide helpful, concise responses about driving, navigation, and vehicle systems. Keep responses brief and focused on driving assistance."
          },
          {
            role: "user",
            content: message
          }
        ],
        max_tokens: 150,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || "I'm here to help with your driving needs.";
  } catch (error) {
    console.error("Error generating AI response:", error);
    return "I'm experiencing some technical difficulties. Please try again.";
  }
}

export async function processVoiceCommand(command: string): Promise<{ action: string; response: string }> {
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: "You are processing voice commands for an OpenPilot driving system. Interpret the command and provide an appropriate response or action. Respond in JSON format with 'action' and 'response' fields."
          },
          {
            role: "user",
            content: command
          }
        ],
        response_format: { type: "json_object" },
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`);
    }

    const data = await response.json();
    const result = JSON.parse(data.choices[0]?.message?.content || '{"action": "none", "response": "Command received."}');
    
    return {
      action: result.action || "none",
      response: result.response || "Command processed."
    };
  } catch (error) {
    console.error("Error processing voice command:", error);
    return {
      action: "error",
      response: "Unable to process voice command. Please try again."
    };
  }
}
