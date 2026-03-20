/**
 * IncreaseScoreTab — AI credit expert chat interface.
 * 
 * SRP: Manages chat state and renders messages.
 * Uses LockedFeature for paywall state.
 */
import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useApp } from "@/context/AppContext";
import { mockChatMessages } from "@/data/mockData";
import LockedFeature from "@/components/shared/LockedFeature";

const IncreaseScoreTab = () => {
  const { isSubscribed } = useApp();
  const [messages, setMessages] = useState(mockChatMessages);
  const [input, setInput] = useState("");

  /* Locked state */
  if (!isSubscribed) {
    return (
      <LockedFeature
        title="AI Credit Expert"
        description="Subscribe to get personalized credit improvement advice from our AI expert."
        ctaText="Unlock AI Expert"
      />
    );
  }

  /** Send user message and generate mock bot reply */
  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: "user" as const,
      text: input,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Simulated bot response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot" as const,
          text: "That's a great question! Based on your credit profile, I'd recommend focusing on clearing your overdue payments first. This can boost your score by 20-40 points within a month. 📈",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] pt-6 px-5 animate-fade-in">
      <h1 className="text-xl font-bold text-foreground mb-4">AI Credit Expert</h1>

      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto space-y-3 pb-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 transition-all ${
                msg.sender === "user"
                  ? "bg-primary text-primary-foreground rounded-br-sm"
                  : "bg-card border border-border text-foreground rounded-bl-sm"
              }`}
            >
              <p className="text-sm whitespace-pre-line">{msg.text}</p>
              <p className={`text-[10px] mt-1 ${msg.sender === "user" ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Message input */}
      <div className="flex items-center gap-2 py-3 border-t border-border">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Ask about your credit..."
          className="flex-1 h-12 rounded-xl bg-card border-border transition-all duration-200 focus-visible:border-primary/50 focus-visible:shadow-[0_0_0_3px_hsl(32,80%,48%,0.1)]"
        />
        <Button
          onClick={handleSend}
          size="icon"
          className="h-12 w-12 rounded-xl gradient-gold text-primary-foreground active:scale-95 transition-transform"
        >
          <Send className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

export default IncreaseScoreTab;
