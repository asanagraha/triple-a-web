"use client";

import { useState } from "react";
import { ChevronDown } from "@/components/icons";


type FAQItem = {
  question: string;
  answer: string;
};

type FAQAccordionProps = {
  items: FAQItem[];
  heading?: string;
};

export function FAQAccordion({ items, heading }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {heading && (
        <h2 className="text-2xl font-bold text-navy mb-8 text-center">
          {heading}
        </h2>
      )}
      
      <div className="space-y-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="border border-gold/20 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-md"
          >
            <button
              onClick={() => toggleItem(index)}
              className="flex w-full items-center justify-between p-6 text-left focus:outline-none focus:ring-2 focus:ring-gold/50"
              aria-expanded={openIndex === index}
              aria-controls={`faq-answer-${index}`}
            >
              <span className="font-medium text-navy">{item.question}</span>
              <ChevronDown
                className={`h-5 w-5 text-gold transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              />
            </button>
            
            <div
              id={`faq-answer-${index}`}
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="p-6 pt-0 text-navy/70">
                <p className="leading-relaxed">{item.answer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}