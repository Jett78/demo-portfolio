"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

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
    <section className="py-24 sm:py-32">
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

          <div className="lg:col-span-3 space-y-4">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                viewport={{ once: true }}
                className="group relative rounded-xl border border-gray-200 bg-white p-6 transition-all hover:border-primarymain/20 hover:shadow-xs hover:shadow-primarymain/5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primarymain/5 ring-1 ring-inset ring-primarymain/20 transition-colors group-hover:bg-primarymain/10">
                    <Check className="h-4 w-4 text-primarymain" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-textforeground">{reason.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-500">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
