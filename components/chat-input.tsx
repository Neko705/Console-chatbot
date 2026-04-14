"use client";

import { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Send, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export function ChatInput({ onSend, disabled, isLoading }: ChatInputProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-expand textarea as user types
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = Math.min(
        textareaRef.current.scrollHeight,
        200
      ) + "px";
    }
  }, [input]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled && !isLoading) {
      onSend(input);
      setInput("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Send on Cmd/Ctrl + Enter
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      handleSubmit(e as any);
    }
    // Don't send on just Enter to allow multi-line input
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex gap-3 items-end">
        <div className="flex-1 flex items-center gap-2 bg-background/50 border border-border/50 rounded-xl px-4 py-2 focus-within:border-primary/50 focus-within:bg-background transition-all duration-200">
          <textarea
            ref={textareaRef}
            placeholder="Type your message... (Ctrl+Enter to send)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled || isLoading}
            rows={1}
            className={cn(
              "flex-1 bg-transparent outline-none placeholder-muted-foreground text-foreground resize-none max-h-[200px] scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent",
              (disabled || isLoading) && "opacity-50 cursor-not-allowed"
            )}
          />
        </div>

        <Button
          type="submit"
          disabled={disabled || isLoading || !input.trim()}
          size="icon"
          className={cn(
            "flex-shrink-0 rounded-lg transition-all duration-200",
            !input.trim() && "opacity-50 cursor-not-allowed"
          )}
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </form>
  );
}
