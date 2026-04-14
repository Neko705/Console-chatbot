"use client";

import { Brain, Zap, Shield, Headphones } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Intelligent Responses",
    description:
      "Get smart, context-aware answers powered by advanced AI technology.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Experience instant responses without any delays or waiting.",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your conversations are encrypted and your privacy is protected.",
  },
  {
    icon: Headphones,
    title: "Always Helpful",
    description: "Get support 24/7, anytime you need assistance or answers.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-in fade-in slide-in-from-top-4 duration-700">
            Powerful Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-top-2 duration-700 delay-200">
            Console comes packed with features to make your life easier and more
            productive.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur-sm hover:border-primary/50 hover:bg-card/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer animate-in fade-in slide-in-from-bottom-4 duration-700"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-all duration-300 group-hover:scale-110">
                  <Icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
