"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const reasons = [
  {
    title: "Integrity",
    description: "We say only what is true — about the job, the salary and the cost. Every demand is verifiable by its LT number.",
  },
  {
    title: "Transparency",
    description: "Government-approved charges in writing, receipts for every payment, and clear answers at every step.",
  },
  {
    title: "Excellence",
    description: "Careful screening and trade testing mean employers get the right people, and workers get the right jobs.",
  },
  {
    title: "Care for Workers",
    description: "Orientation before departure, support after arrival — we treat every candidate's family like our own.",
  },
  {
    title: "Speed Without Shortcuts",
    description: "Efficient processing that never skips a legal step. Fast because we are organised, not because we cut corners.",
  },
  {
    title: "Long-Term Partnerships",
    description: "Employers who hire through us come back. Our relationships are measured in years, not single placements.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="sm:py-26 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-5 lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-2 lg:sticky lg:top-24"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-primarymain/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primarymain ring-1 ring-inset ring-primarymain/20">
              <Sparkles className="h-3.5 w-3.5" />
              Why Us
            </span>
            <h2 className="mt-6 text-2xl font-extrabold text-textforeground sm:text-4xl">
              Built on trust,
              <span className="block text-primarymain">Run with care.</span>
            </h2>
            <p className="mt-6 text-base leading-7 text-gray-600">
              Foreign employment changes lives — a worker&apos;s, a family&apos;s,
              an employer&apos;s. These are the values we run on, every single
              day.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-3">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                viewport={{ once: true }}
                className={`group rounded-2xl border border-gray-200 p-7 shadow-xs transition-all duration-300 hover:border-primarymain/30 hover:shadow-xs ${
                  i % 2 === 1 ? "bg-primarymain/5" : "bg-white"
                }`}
              >
                <div className="text-3xl font-extrabold tracking-tight text-primarymain">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-4 text-base font-semibold text-textforeground">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
