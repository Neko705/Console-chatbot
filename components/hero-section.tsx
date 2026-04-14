"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-40 animate-float"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-secondary/20 rounded-full blur-3xl opacity-40 animate-float animation-delay-200"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-20 animate-float animation-delay-100"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Badge with fade-in animation */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-card/50 backdrop-blur-sm mb-6 animate-in fade-in slide-in-from-top-4 duration-700">
          <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-sm text-muted-foreground">
            Powered by Advanced AI
          </span>
        </div>

        {/* Staggered headline animation */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-in fade-in slide-in-from-top-8 duration-1000 fill-mode-both">
          Meet <span className="text-gradient bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Console</span>
        </h1>

        {/* Description with delayed animation */}
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          Your intelligent AI assistant ready to help you with anything. Get
          instant answers, creative solutions, and smart conversations.
        </p>

        {/* CTA buttons with hover effects */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-in fade-in duration-1000 delay-500">
          <Link href="/chat">
            <Button size="lg" className="gap-2 group bg-primary hover:bg-primary/90 transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
              Try the Chatbot
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="group transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-primary/50">
            Learn More
          </Button>
        </div>

        {/* Feature highlight cards with staggered animation */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mt-12">
          {[
            { value: "24/7", label: "Always Available" },
            { value: "Instant", label: "Quick Responses" },
            { value: "Smart", label: "AI Powered" },
          ].map((feature, index) => (
            <div
              key={index}
              className="p-4 rounded-lg border border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/50 transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:bg-card/50 animate-in fade-in slide-in-from-bottom-2 duration-700"
            >
              <div className="text-2xl font-bold text-primary">{feature.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{feature.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
