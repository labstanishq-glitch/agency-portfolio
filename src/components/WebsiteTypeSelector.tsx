"use client";

import { ServiceCategorySelector } from "@/components/ServiceCategorySelector";
import { websiteDevelopmentTypes } from "@/lib/data";

export function WebsiteTypeSelector() {
  return (
    <ServiceCategorySelector
      categories={websiteDevelopmentTypes}
      tablistAriaLabel="Website types"
      introText="Explore typical website types below. Capabilities are what we can scope and build with you — not every item is required on every project."
    />
  );
}