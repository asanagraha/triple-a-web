"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronRight } from "@/components/icons";
import type { ProcessStep } from "@/types/process";

interface AnimatedProcessFlowProps {
  steps: ProcessStep[];
}

export function AnimatedProcessFlow({ steps }: AnimatedProcessFlowProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const nextStep = useCallback(() => {
    if (activeStep < steps.length - 1) {
      setIsAnimating(true);
      setTimeout(() => {
        setActiveStep(activeStep + 1);
        setIsAnimating(false);
      }, 600);
    }
  }, [activeStep, steps.length]);

  const prevStep = useCallback(() => {
    if (activeStep > 0) {
      setIsAnimating(true);
      setTimeout(() => {
        setActiveStep(activeStep - 1);
        setIsAnimating(false);
      }, 600);
    }
  }, [activeStep]);

  // Auto-advance through steps
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating && activeStep < steps.length - 1) {
        nextStep();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [activeStep, isAnimating, steps.length, nextStep]);

  const goToStep = (index: number) => {
    if (index !== activeStep) {
      setIsAnimating(true);
      setTimeout(() => {
        setActiveStep(index);
        setIsAnimating(false);
      }, 600);
    }
  };

  return (
    <div ref={containerRef} className="w-full max-w-5xl mx-auto">
      {/* Process visualization */}
      <div className="relative">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy/5 to-gold/5 rounded-3xl blur-3xl opacity-30" />

        {/* Main container */}
        <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 sm:p-8 border border-gold/20">
          {/* Progress bar */}
          <div className="mb-10">
            <div className="flex justify-between text-sm text-navy/70 mb-2">
              <span>Process Progress</span>
              <span>{activeStep + 1} of {steps.length}</span>
            </div>
            <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-navy to-gold h-full transition-all duration-1000 ease-out"
                style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Step visualization */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {steps.map((step, index) => {
              const isActive = index === activeStep;
              const isCompleted = index < activeStep;
              const isNext = index === activeStep + 1;

              return (
                <div
                  key={step.number}
                  className={`relative group cursor-pointer transition-all duration-500 ${
                    isActive ? "transform scale-105" : ""
                  }`}
                  onClick={() => goToStep(index)}
                >
                  {/* Step card */}
                  <div
                    className={`relative bg-white rounded-xl shadow-lg transition-all duration-500 p-6 border-2 ${
                      isActive
                        ? "border-gold shadow-xl transform scale-105"
                        : isCompleted
                        ? "border-green-500 bg-green-50"
                        : isNext
                        ? "border-gold/200 bg-gold/10"
                        : "border-gray-200 hover:border-gold/300 hover:shadow-md"
                    }`}
                  >
                    {/* Step icon */}
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 transition-all duration-300 ${
                      isActive
                        ? "bg-gold text-navy"
                        : isCompleted
                        ? "bg-green-500 text-white"
                        : "bg-navy text-white"
                    }`}>
                      <span className="font-bold text-lg">{step.number}</span>
                    </div>

                    {/* Step title */}
                    <h3 className={`text-center font-semibold text-base mb-2 transition-colors duration-300 ${
                      isActive ? "text-gold" : "text-navy"
                    }`}>
                      {step.title}
                    </h3>

                    {/* Step description */}
                    <p className="text-center text-xs text-navy/70 line-clamp-3">
                      {step.body}
                    </p>
                  </div>

                  {/* Connection arrow - removed absolute positioning to prevent overlaps */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:flex items-center justify-center my-2">
                      <ChevronRight
                        className={`h-5 w-5 transition-all duration-300 ${
                          isActive || isNext ? "text-gold" : "text-gray-300"
                        }`}
                      />
                    </div>
                  )}

                  {/* Pulse effect for active step */}
                  {isActive && (
                    <div className="pointer-events-none absolute -inset-2 rounded-xl border-2 border-gold/30 animate-pulse" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Step details */}
          <div className="bg-gradient-to-r from-navy/5 to-gold/5 rounded-xl p-6 sm:p-8 mb-8 border border-gold/20">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gold text-navy flex items-center justify-center font-bold text-xl">
                  {steps[activeStep].number}
                </div>
              </div>

              <div className="flex-1 w-full">
                <h2 className="text-xl sm:text-2xl font-bold text-navy mb-3">
                  {steps[activeStep].title}
                </h2>
                <p className="text-navy/80 leading-relaxed mb-6">
                  {steps[activeStep].body}
                </p>

                {/* Action items */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white/60 rounded-lg p-4 border border-gold/20">
                    <h4 className="font-semibold text-navy mb-2 text-sm">Key Actions</h4>
                    <ul className="text-xs text-navy/70 space-y-1">
                      <li>• Gather required documents</li>
                      <li>• Schedule consultation</li>
                      <li>• Review compliance requirements</li>
                    </ul>
                  </div>

                  <div className="bg-white/60 rounded-lg p-4 border border-gold/20">
                    <h4 className="font-semibold text-navy mb-2 text-sm">Timeline</h4>
                    <p className="text-xs text-navy/70">
                      Typically {activeStep + 1 === 1 ? "1-2 days" : activeStep + 1 === 2 ? "3-5 days" : "1-2 weeks"}
                    </p>
                  </div>

                  <div className="bg-white/60 rounded-lg p-4 border border-gold/20">
                    <h4 className="font-semibold text-navy mb-2 text-sm">Deliverables</h4>
                    <p className="text-xs text-navy/70">
                      {activeStep + 1 === 1 ? "Initial assessment" : activeStep + 1 === 2 ? "Detailed proposal" : "Completed documentation"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation controls */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <button
              onClick={prevStep}
              disabled={activeStep === 0}
              className="px-5 py-2.5 sm:px-6 sm:py-3 bg-navy text-white rounded-lg hover:bg-navy/80 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm"
            >
              <ChevronRight className="h-4 w-4 rotate-180" />
              Previous
            </button>

            <div className="flex gap-2">
              {steps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToStep(index)}
                  className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                    index === activeStep
                      ? "bg-gold scale-125"
                      : index < activeStep
                      ? "bg-green-500"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextStep}
              disabled={activeStep === steps.length - 1}
              className="px-5 py-2.5 sm:px-6 sm:py-3 bg-gold text-navy rounded-lg hover:bg-gold/80 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}