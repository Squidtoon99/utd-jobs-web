"use client";
import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi! I'm your UTD CareerPath assistant. I can help you with job search tips, interview prep, or answer questions about your learning pathway. How can I help you today?",
      sender: "bot",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    // Simulate bot response
    setTimeout(() => {
      const botResponse = generateBotResponse(inputValue);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: "bot",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const generateBotResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes("interview") || lowerInput.includes("prepare")) {
      return "For interview prep, I recommend: 1) Practice coding on LeetCode (focus on Easy-Medium problems), 2) Review your projects and be ready to discuss them, 3) Research the company culture and recent news, 4) Prepare STAR method examples for behavioral questions. Would you like specific tips for technical or behavioral interviews?";
    }
    if (lowerInput.includes("resume") || lowerInput.includes("cv")) {
      return "UTD Career Services offers free resume reviews! Visit them at Student Services Building. Key tips: 1) Keep it to 1 page, 2) Use action verbs, 3) Quantify achievements, 4) Tailor it for each position. Need help with a specific section?";
    }
    if (lowerInput.includes("company") || lowerInput.includes("apply")) {
      return "Great companies near UTD include Texas Instruments, American Airlines, AT&T, Capital One, and JPMorgan Chase. They actively recruit from UTD! I can help you find relevant positions or prepare your application. What interests you most?";
    }
    if (lowerInput.includes("pathway") || lowerInput.includes("course") || lowerInput.includes("learn")) {
      return "Your learning pathway is personalized based on your target roles. I see you're working on Data Structures and Full Stack Development - great choices! Complete these to unlock System Design and ML courses. Need recommendations for your specific career goal?";
    }
    if (lowerInput.includes("thank") || lowerInput.includes("thanks")) {
      return "You're welcome! I'm here whenever you need help with your job search or career planning. Good luck! 🎯";
    }
    
    return "I can help you with: job search strategies, interview preparation, resume tips, company research, and learning pathway recommendations. What would you like to know more about?";
  };

  const quickActions = [
    "Interview tips",
    "Resume help",
    "Top companies near UTD",
    "Learning recommendations"
  ];

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-orange-600 hover:bg-orange-700 z-50"
        size="icon"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    );
  }

  return (
    <Card className="fixed bottom-6 right-6 w-[380px] h-[500px] shadow-2xl z-50 flex flex-col">
      <div className="bg-gradient-to-r from-orange-600 to-green-600 p-4 rounded-t-lg flex items-center justify-between">
        <div className="flex items-center gap-2 text-white">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5 text-orange-600" />
          </div>
          <div>
            <p className="text-sm">CareerPath Assistant</p>
            <p className="text-xs opacity-90">Online</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsOpen(false)}
          className="text-white hover:bg-white/20 h-8 w-8"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      <CardContent className="flex-1 p-4 overflow-y-auto bg-gray-50">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-2 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.sender === "bot" && (
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarFallback className="bg-orange-100">
                    <Bot className="w-4 h-4 text-orange-600" />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={`max-w-[75%] rounded-lg px-3 py-2 text-sm ${
                  message.sender === "user"
                    ? "bg-orange-600 text-white"
                    : "bg-white border shadow-sm"
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {messages.length <= 1 && (
          <div className="mt-4 space-y-2">
            <p className="text-xs text-gray-600 mb-2">Quick actions:</p>
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="w-full justify-start text-xs h-8"
                onClick={() => {
                  setInputValue(action);
                  handleSend();
                }}
              >
                {action}
              </Button>
            ))}
          </div>
        )}
      </CardContent>

      <div className="p-3 border-t bg-white rounded-b-lg">
        <div className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask me anything..."
            className="flex-1 h-9 text-sm"
          />
          <Button
            onClick={handleSend}
            size="icon"
            className="h-9 w-9 bg-orange-600 hover:bg-orange-700"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
