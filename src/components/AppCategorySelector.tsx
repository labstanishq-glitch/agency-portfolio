"use client";

import { ServiceCategorySelector } from "@/components/ServiceCategorySelector";
import { appDevelopmentCategories } from "@/lib/data";

export function AppCategorySelector() {
  return (
    <ServiceCategorySelector
      categories={appDevelopmentCategories}
      tablistAriaLabel="App development categories"
      introText="Explore app development categories below. Features reflect what we can scope and build with you — not every item applies to every engagement."
    />
  );
}