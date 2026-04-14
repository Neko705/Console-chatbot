"use client";

import { MessageSquare, Zap, Lightbulb, Check } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "Start Chatting",
    description:
      "Open a conversation with Console and ask anything on your mind.",
    number: "1",
  },
  {
    icon: Zap,
    title: "Get Instant Answers",
    description: "Receive intelligent responses powered by cutting-edge AI.",
    number: "2",
  },
  {
    icon: Lightbulb,
    title: "Get Inspired",
    description:
      "Explore new ideas, solve problems, and unlock your creativity.",
    number: "3",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-in fade-in slide-in-from-top-4 duration-700">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-top-2 duration-700 delay-200">
            Experience the simplicity of conversing with cutting-edge AI
            technology.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative group animate-in fade-in slide-in-from-bottom-4 duration-700">
                {/* Card */}
                <div className="h-full rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/50 hover:bg-card/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 p-8">
                  {/* Step Number Circle */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-primary/20 flex items-center justify-center font-bold text-primary text-lg">
                      {step.number}
                    </div>
                    {index < steps.length - 1 && (
                      <div className="hidden md:block absolute top-6 -right-8 w-4 h-0.5 bg-gradient-to-r from-primary/50 to-transparent"></div>
                    )}
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all duration-300">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Mobile connector line */}
                {index < steps.length - 1 && (
                  <div className="md:hidden absolute -bottom-8 left-6 w-0.5 h-8 bg-gradient-to-b from-primary/50 to-transparent"></div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 rounded-xl border border-border/50 bg-gradient-to-r from-primary/5 to-secondary/5 backdrop-blur-sm text-center">
          <h3 className="text-2xl font-semibold mb-3">Ready to get started?</h3>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Start your journey with Console today and experience the power of intelligent AI assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all duration-300 hover:shadow-lg">
              Try Console
            </button>
            <button className="px-6 py-2 rounded-lg border border-primary text-primary font-medium hover:bg-primary/10 transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
