"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  FileCheck2,
  Layers,
  ShieldCheck,
} from "@/components/icons";

type WorkflowStep = {
  title: string;
  body: string;
};

type ServiceWorkflowProps = {
  steps: WorkflowStep[];
  timelineLabel: string;
  timelineValue: string;
};

const stepIcons = [Compass, Layers, FileCheck2, ShieldCheck, CheckCircle2];

export function ServiceWorkflow({
  steps,
  timelineLabel,
  timelineValue,
}: ServiceWorkflowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = steps[activeIndex] ?? steps[0];
  const ActiveIcon = stepIcons[activeIndex % stepIcons.length] ?? Compass;
  const progressPercent =
    steps.length > 1 ? Math.round((activeIndex / (steps.length - 1)) * 100) : 100;

  if (!currentStep) return null;

  return (
    <div className="mt-6 space-y-6">
      {/* Interactive Progress Header */}
      <div className="border border-navy/10 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 pb-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">
            <Clock className="h-4 w-4 text-gold" />
            <span>{timelineLabel}:</span>
            <span className="text-navy">{timelineValue}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous step"
              className="flex h-8 w-8 items-center justify-center border border-navy/15 text-navy transition-colors hover:border-gold disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4 rotate-180" />
            </button>
            <span className="min-w-[3.5rem] text-center text-xs font-semibold text-navy">
              {activeIndex + 1} / {steps.length}
            </span>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => Math.min(steps.length - 1, prev + 1))
              }
              disabled={activeIndex === steps.length - 1}
              aria-label="Next step"
              className="flex h-8 w-8 items-center justify-center border border-navy/15 text-navy transition-colors hover:border-gold disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Stepper Bar */}
        <div className="relative mt-6">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-4 h-0.5 bg-navy/10"
          />
          <div
            aria-hidden="true"
            className="absolute left-0 top-4 h-0.5 bg-gold transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
          <div className="relative flex justify-between">
            {steps.map((step, index) => {
              const isActive = index === activeIndex;
              const isCompleted = index < activeIndex;
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-current={isActive ? "step" : undefined}
                  className="group flex flex-col items-center focus:outline-none"
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold transition-all duration-300 ${
                      isActive
                        ? "scale-110 border-gold bg-navy text-gold shadow-sm"
                        : isCompleted
                          ? "border-gold bg-gold text-white"
                          : "border-navy/20 bg-white text-navy/70 group-hover:border-gold"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      index + 1
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detail Card */}
        <div className="mt-6 flex flex-col gap-4 border-t border-navy/10 pt-5 sm:flex-row sm:items-start">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-gold/40 bg-mist text-navy">
            <ActiveIcon className="h-6 w-6 text-gold" />
          </div>
          <div className="flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
              Stage 0{activeIndex + 1}
            </p>
            <h3 className="mt-1 font-display text-xl text-navy">
              {currentStep.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-navy/75">
              {currentStep.body}
            </p>
          </div>
          {activeIndex < steps.length - 1 ? (
            <button
              type="button"
              onClick={() => setActiveIndex(activeIndex + 1)}
              className="inline-flex shrink-0 items-center gap-1.5 self-start border border-navy/15 px-3 py-1.5 text-xs font-semibold text-navy transition-colors hover:border-gold hover:text-gold"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Full Clickable Timeline Overview */}
      <ol className="space-y-0">
        {steps.map((step, index) => {
          const isActive = index === activeIndex;
          return (
            <li
              key={step.title}
              className="relative border-l border-navy/15 pb-6 pl-8 last:pb-0"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group w-full text-left focus:outline-none"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[13px] top-0 flex h-6 w-6 items-center justify-center border text-[11px] font-semibold transition-colors ${
                    isActive
                      ? "border-gold bg-navy text-gold"
                      : "border-gold/60 bg-mist text-navy group-hover:bg-gold group-hover:text-white"
                  }`}
                >
                  {index + 1}
                </span>
                <h3
                  className={`text-base font-semibold transition-colors ${
                    isActive ? "text-gold" : "text-navy group-hover:text-gold"
                  }`}
                >
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-navy/70">
                  {step.body}
                </p>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
