import { ChevronRight } from "@/components/icons";

type ProcessStep = {
  number: string;
  title: string;
  body: string;
};

type ProcessTimelineProps = {
  steps: ProcessStep[];
  vertical?: boolean;
};

export function ProcessTimeline({ steps, vertical = false }: ProcessTimelineProps) {
  return (
    <div className={`w-full ${vertical ? "space-y-8" : "grid grid-cols-3 gap-8"}`}>
      {steps.map((step, index) => (
        <div key={step.number} className="relative">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-gold bg-mist">
                <span className="font-bold text-gold">{step.number}</span>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-navy">{step.title}</h3>
              <p className="mt-2 text-sm text-navy/70">{step.body}</p>
            </div>
          </div>
          
          {index < steps.length - 1 && (
            <div className={`absolute top-10 ${vertical ? "left-5 -ml-px h-8 w-0.5 bg-gold/30" : "hidden"}`}>
              <div className="absolute -right-1 top-8 h-4 w-4 rotate-45 border-r-2 border-b-2 border-gold/30" />
            </div>
          )}
          
          {!vertical && index < steps.length - 1 && (
            <div className="hidden lg:block absolute top-5 -right-4 h-6 w-6 text-gold/50">
              <ChevronRight className="h-6 w-6" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}