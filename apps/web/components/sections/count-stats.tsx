"use client";

import { motion } from "framer-motion";
import { HOMEPAGE_STATS } from "@/lib/site";

// Shared Count Stats band — used by both the homepage (StatsBand) and the
// About page (StatsSection) so the numbers, labels and dark styling can
// never drift apart. Values come from HOMEPAGE_STATS in lib/site.ts.
export default function CountStats() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(37,99,235,0.25),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-secondarymain">
          Let the Numbers Talk
        </p>
        <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          {HOMEPAGE_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-medium text-white/60">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
