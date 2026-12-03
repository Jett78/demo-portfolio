"use client";

import CountStats from "../count-stats";

// About page stats — renders the shared CountStats component so the About
// page and homepage always show the same numbers.
export default function StatsSection() {
  return <CountStats />;
}
