"use client";

import { useState } from "react";
import { ChevronDown } from "@/components/icons";

// type ServiceFilterProps = {
  //   allServices: Service[]; // Ready for future implementation
// };

const categories = [
  { key: "all", label: "All services" },
  { key: "company", label: "Company setup" },
  { key: "immigration", label: "Immigration" },
  { key: "legality", label: "Legality" },
  { key: "resolution", label: "Problem assistance" },
];

export function ServiceFilter() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  
  // Filter services based on categories (ready for future implementation)
  // const filteredServices = allServices.filter(service => {
  //   if (selectedCategory === "all") return true;
  //   return service.category === selectedCategory;
  // });
  const [isOpen, setIsOpen] = useState(false);

  const handleFilter = (category: string) => {
    setSelectedCategory(category);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-navy">Filter by service</h3>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 rounded-md border border-gold/30 bg-mist px-4 py-2 text-sm font-medium text-navy transition-colors hover:bg-gold/10 focus:outline-none focus:ring-2 focus:ring-gold/50"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
        >
          {categories.find(cat => cat.key === selectedCategory)?.label}
          <ChevronDown 
            className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} 
          />
        </button>
      </div>
      
      {isOpen && (
        <div className="absolute top-full left-0 z-10 mt-1 w-full rounded-md border border-gold/20 bg-white shadow-lg">
          <ul 
            className="py-1"
            role="listbox"
          >
            {categories.map((category) => (
              <li
                key={category.key}
                role="option"
                aria-selected={selectedCategory === category.key}
                className={`px-4 py-2 text-sm cursor-pointer transition-colors ${
                  selectedCategory === category.key
                    ? "bg-gold/10 text-gold font-medium"
                    : "text-navy hover:bg-mist"
                }`}
                onClick={() => handleFilter(category.key)}
              >
                {category.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}