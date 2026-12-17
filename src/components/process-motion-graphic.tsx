"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight } from "@/components/icons";

interface ProcessMotionGraphicProps {
  steps: Array<{
    number: string;
    title: string;
    body: string;
  }>;
}

// Particle class for motion effects
class Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  life: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 2;
    this.vy = (Math.random() - 0.5) * 2;
    this.radius = Math.random() * 3 + 1;
    this.color = `rgba(181, 148, 73, ${Math.random() * 0.5 + 0.3})`;
    this.alpha = 1;
    this.life = Math.random() * 100 + 50;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= 0.01;
    this.life--;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function ProcessMotionGraphic({ steps }: ProcessMotionGraphicProps) {
  const [activeStep, setActiveStep] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);

  // Initialize particles
  const createParticles = (x: number, y: number, count = 20) => {
    for (let i = 0; i < count; i++) {
      particlesRef.current.push(new Particle(x, y));
    }
  };

  // Animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particlesRef.current = particlesRef.current.filter(particle => {
        particle.update();
        particle.draw(ctx);
        return particle.life > 0 && particle.alpha > 0;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Create particles when step changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    createParticles(centerX, centerY, 30);
  }, [activeStep]);

  // Handle step navigation
  const nextStep = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep(activeStep + 1);
    }
  };

  const prevStep = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Canvas for particle effects */}
      <canvas
        ref={canvasRef}
        width={800}
        height={400}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Process visualization */}
      <div className="relative z-10 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-gold/20">
        <div className="grid grid-cols-3 gap-8 mb-8">
          {steps.map((step, index) => {
            const isActive = index === activeStep;
            const isCompleted = index < activeStep;
            
            return (
              <div
                key={step.number}
                className={`relative text-center p-4 rounded-xl transition-all duration-500 ${
                  isActive
                    ? "bg-gold/10 border-2 border-gold scale-105"
                    : isCompleted
                    ? "bg-green-50 border border-green-200"
                    : "bg-gray-50 border border-gray-200 hover:bg-gray-100"
                }`}
                onClick={() => setActiveStep(index)}
              >
                <div className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center font-bold text-lg mb-3 transition-all duration-300 ${
                  isActive
                    ? "bg-gold text-navy scale-110"
                    : isCompleted
                    ? "bg-green-500 text-white"
                    : "bg-navy text-white"
                }`}>
                  {step.number}
                </div>
                
                <h3 className={`font-semibold transition-colors duration-300 ${
                  isActive ? "text-gold" : "text-navy"
                }`}>
                  {step.title}
                </h3>
                
                {/* Connection line */}
                {index < steps.length - 1 && (
                  <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 hidden lg:block">
                    <ChevronRight className={`h-4 w-4 transition-transform duration-300 ${
                      isActive ? "text-gold rotate-90" : "text-gray-300"
                    }`} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Step details */}
        <div className="bg-navy/5 rounded-xl p-6 border border-gold/20">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 rounded-full bg-gold text-navy flex items-center justify-center font-bold">
              {steps[activeStep].number}
            </div>
            <h3 className="text-xl font-bold text-navy">
              {steps[activeStep].title}
            </h3>
          </div>
          
          <p className="text-navy/80 leading-relaxed">
            {steps[activeStep].body}
          </p>
          
          {/* Interactive elements */}
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="flex items-center gap-2 text-sm text-navy/70">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Active Process
            </div>
            <div className="flex items-center gap-2 text-sm text-navy/70">
              <div className="w-2 h-2 bg-gold rounded-full" />
              {activeStep + 1} of {steps.length} steps
            </div>
          </div>
        </div>

        {/* Navigation controls */}
        <div className="flex justify-between mt-6">
          <button
            onClick={prevStep}
            disabled={activeStep === 0}
            className="px-6 py-2 bg-navy text-white rounded-lg hover:bg-navy/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous Step
          </button>
          
          <button
            onClick={nextStep}
            disabled={activeStep === steps.length - 1}
            className="px-6 py-2 bg-gold text-navy rounded-lg hover:bg-gold/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next Step
          </button>
        </div>
      </div>

      {/* Progress indicator */}
      <div className="mt-6 bg-gray-200 rounded-full h-2 overflow-hidden">
        <div
          className="bg-gold h-full transition-all duration-500 ease-out"
          style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
        />
      </div>
    </div>
  );
}