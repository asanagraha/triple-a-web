"use client";

import { useState, type ReactNode } from "react";
import { serviceCategories, type ServiceCategory } from "@/data/services";

type FilterableServiceItem = {
  slug: string;
  category: ServiceCategory;
  card: ReactNode;
};

type ServiceFilterProps = {
  allLabel: string;
  filterLabel: string;
  categories: Record<ServiceCategory, string>;
  items: FilterableServiceItem[];
  actionSlot?: ReactNode;
};

export function ServiceFilter({
  allLabel,
  filterLabel,
  categories,
  items,
  actionSlot,
}: ServiceFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | ServiceCategory>("all");

  const visibleItems =
    selectedCategory === "all"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label={filterLabel}
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            aria-pressed={selectedCategory === "all"}
            className={`border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
              selectedCategory === "all"
                ? "border-navy bg-navy text-white"
                : "border-navy/15 bg-white text-navy hover:border-gold"
            }`}
          >
            {allLabel}
          </button>
          {serviceCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={`border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? "border-navy bg-navy text-white"
                    : "border-navy/15 bg-white text-navy hover:border-gold"
                }`}
              >
                {categories[category]}
              </button>
            );
          })}
        </div>
        {actionSlot}
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => (
          <div key={item.slug} className="h-full">
            {item.card}
          </div>
        ))}
      </div>
    </div>
  );
}
