"use client";

import { useEffect, useRef, useState } from "react";
import { ChatMessage } from "./chat-message";
import { ChatInput } from "./chat-input";
import { Button } from "@/components/ui/button";
import { RotateCcw, Menu, X, Sun, Moon, Plus } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  content: string;
  role: "user" | "assistant";
  timestamp: Date;
}

export function ChatContainer() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hey! I'm Console, your AI assistant. How can I help you today?",
      role: "assistant",
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { theme, setTheme } = useTheme();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      role: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // Simulate API call - replace with your actual API endpoint
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: `I received your message: "${content}". This is a demo response. Connect your AI API to get real responses!`,
        role: "assistant",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 500);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "1",
        content:
          "Hey! I'm Console, your AI assistant. How can I help you today?",
        role: "assistant",
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed md:relative w-64 bg-card/50 border-r border-border/50 h-screen flex flex-col transition-transform duration-300 z-40 backdrop-blur-sm",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-border/50">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/30 to-primary/20 flex items-center justify-center font-bold text-primary text-lg">
              C
            </div>
            <div>
              <h1 className="font-bold text-lg">Console</h1>
              <p className="text-xs text-muted-foreground">AI Assistant</p>
            </div>
          </div>
        </div>

        {/* New Chat Button */}
        <div className="p-4 border-b border-border/50">
          <Button
            variant="outline"
            className="w-full justify-start gap-2 rounded-lg hover:bg-primary/10"
            onClick={handleClearChat}
          >
            <Plus className="w-4 h-4" />
            New Chat
          </Button>
        </div>

        {/* Chat History - Empty State */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="text-center text-muted-foreground text-sm py-8">
            <p>No chat history</p>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="border-t border-border/50 p-4 space-y-2">
          <Button
            variant="ghost"
            className="w-full justify-start gap-2 text-sm"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-4 h-4" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4" />
                <span>Dark Mode</span>
              </>
            )}
          </Button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm p-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden"
            >
              {sidebarOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
            <div>
              <h2 className="font-semibold text-base">Console Chat</h2>
              <p className="text-xs text-muted-foreground">
                {isLoading ? "Console is thinking..." : "Ready to help"}
              </p>
            </div>
          </div>
        </header>

        {/* Messages Area - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto w-full px-4 py-6 space-y-4">
            {messages.length === 1 && messages[0].role === "assistant" && (
              <div className="text-center py-8">
                <h3 className="text-2xl font-semibold mb-2">Welcome to Console</h3>
                <p className="text-muted-foreground">
                  Start a conversation or ask me anything
                </p>
              </div>
            )}

            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}

            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center animate-pulse flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <div className="bg-muted border border-border/50 rounded-lg px-4 py-3 rounded-tl-lg max-w-md">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" />
                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce animation-delay-100" />
                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce animation-delay-200" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area - Fixed at Bottom */}
        <div className="border-t border-border/50 bg-card/50 backdrop-blur-sm sticky bottom-0">
          <div className="max-w-4xl mx-auto w-full px-4 py-4">
            <ChatInput
              onSend={handleSendMessage}
              disabled={isLoading}
              isLoading={isLoading}
            />
            <p className="text-xs text-center text-muted-foreground mt-3">
              Console can make mistakes. Always verify important information.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
