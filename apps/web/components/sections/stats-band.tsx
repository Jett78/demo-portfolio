"use client";

import CountStats from "./count-stats";

// Homepage stats band — renders the shared CountStats component so the
// homepage and About page always show the same numbers.
export default function StatsBand() {
  return <CountStats />;
}
