"use client";

import { useState, useEffect } from "react";
import { ChevronRight } from "@/components/icons";
import type { ProcessStep } from "@/types/process";

type InteractiveProcessTimelineProps = {
  steps: ProcessStep[];
  vertical?: boolean;
};

export function InteractiveProcessTimeline({ steps, vertical = false }: InteractiveProcessTimelineProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-advance through steps
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        setActiveStep((prev) => (prev + 1) % steps.length);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [steps.length, isAnimating]);

  const handleStepClick = (index: number) => {
    setIsAnimating(true);
    setActiveStep(index);
    
    // Reset animation state after transition
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <div className={`w-full ${vertical ? "space-y-8" : "space-y-12"}`}>
      {/* Progress indicator */}
      <div className="relative">
        {vertical ? (
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gold/20" />
        ) : (
          <div className="absolute top-8 left-0 right-0 h-0.5 bg-gold/20" />
        )}
        
        {/* Progress line */}
        <div 
          className={`absolute ${vertical ? "left-5 top-0 w-0.5" : "top-8 left-0 h-0.5"} bg-gold transition-all duration-1000 ease-out`}
          style={vertical ? 
            { height: `${((activeStep + 1) / steps.length) * 100}%` } : 
            { width: `${((activeStep + 1) / steps.length) * 100}%` }
          }
        />
      </div>

      {/* Steps */}
      <div className={`${vertical ? "space-y-8" : "grid grid-cols-3 gap-8"}`}>
        {steps.map((step, index) => {
          const isActive = index === activeStep;
          const isCompleted = index < activeStep;
          
          return (
            <div
              key={step.number}
              className={`relative group cursor-pointer transition-all duration-300 ${
                isActive ? "scale-105" : ""
              }`}
              onClick={() => handleStepClick(index)}
            >
              {/* Step connector */}
              {index < steps.length - 1 && (
                <div className={`absolute ${vertical ? "left-5 top-12 -translate-x-1/2" : "top-8 right-0 translate-x-1/2"} hidden lg:block`}>
                  <div className={`h-6 w-6 rounded-full bg-gold/20 flex items-center justify-center transition-colors duration-300 ${
                    isCompleted ? "bg-gold/40" : ""
                  }`}>
                    <ChevronRight className={`h-3 w-3 text-gold transition-transform duration-300 ${
                      isActive ? "rotate-90" : ""
                    }`} />
                  </div>
                </div>
              )}

              {/* Step content */}
              <div
                className={`relative flex items-start gap-4 p-6 rounded-xl border transition-all duration-300 ${
                  isActive 
                    ? "border-gold/50 bg-gold/5 shadow-lg" 
                    : isCompleted
                    ? "border-gold/20 bg-gold/5" 
                    : "border-transparent hover:border-gold/30 hover:bg-mist/50"
                }`}
              >
                {/* Step number */}
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                  isActive 
                    ? "bg-gold text-navy scale-110" 
                    : isCompleted
                    ? "bg-gold/20 text-gold" 
                    : "bg-navy/10 text-navy"
                }`}>
                  {step.number}
                </div>

                {/* Step info */}
                <div className="flex-1">
                  <h3 className={`text-lg font-semibold transition-colors duration-300 ${
                    isActive ? "text-gold" : "text-navy"
                  }`}>
                    {step.title}
                  </h3>
                  <p className={`mt-2 text-sm leading-6 transition-opacity duration-300 ${
                    isActive ? "text-navy/80" : "text-navy/60"
                  }`}>
                    {step.body}
                  </p>
                </div>

                {/* Active indicator */}
                {isActive && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gold rounded-full flex items-center justify-center animate-pulse">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                )}

                {/* Completed indicator */}
                {isCompleted && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Step description overlay */}
              {isActive && (
                <div className="mt-4 p-4 bg-white/90 backdrop-blur-sm rounded-lg border border-gold/30 shadow-lg">
                  <p className="text-sm text-navy/80">
                    This step involves understanding your specific situation and requirements. Our team will work closely with you to identify the best approach.
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Navigation controls */}
      <div className="flex justify-center gap-4 mt-8">
        <button
          onClick={() => {
            setIsAnimating(true);
            setActiveStep((prev) => (prev - 1 + steps.length) % steps.length);
            setTimeout(() => setIsAnimating(false), 300);
          }}
          className="px-4 py-2 bg-navy text-white rounded-lg hover:bg-navy/80 transition-colors disabled:opacity-50"
          disabled={activeStep === 0}
        >
          Previous
        </button>
        <button
          onClick={() => {
            setIsAnimating(true);
            setActiveStep((prev) => (prev + 1) % steps.length);
            setTimeout(() => setIsAnimating(false), 300);
          }}
          className="px-4 py-2 bg-gold text-navy rounded-lg hover:bg-gold/80 transition-colors disabled:opacity-50"
          disabled={activeStep === steps.length - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
}