"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Globe2,
  HandHeart,
  PiggyBank,
  Wrench,
} from "lucide-react";

const points = [
  {
    icon: HandHeart,
    title: "Unmatched Loyalty",
    description:
      "Nepali workers are known worldwide for their honesty, dedication and long-term commitment to their employers.",
  },
  {
    icon: Wrench,
    title: "Versatile Skillsets",
    description:
      "From construction and hospitality to healthcare and manufacturing — trained, trade-tested and ready to work.",
  },
  {
    icon: Globe2,
    title: "Cultural Adaptability",
    description:
      "Quick to adapt to new countries, workplaces and cultures, with a respectful attitude that employers value.",
  },
  {
    icon: PiggyBank,
    title: "Cost-Effective",
    description:
      "Skilled, reliable manpower at competitive cost — without compromising on quality, safety or compliance.",
  },
];

export default function WhyHire() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_0%,rgba(37,99,235,0.25),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondarymain">
            Global Workforce
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            Why hire Nepali workers?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            For decades, employers across the Gulf, Europe and Asia have trusted
            Nepali workers for their skill, honesty and hard work. We make
            hiring them simple and fully compliant.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-white/5 p-7 ring-1 ring-white/10 transition-colors hover:bg-white/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-primarymain to-secondarymain">
                <point.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-5 text-base font-bold text-white">
                {point.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-primarymain to-secondarymain px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primarymain/25 transition-all duration-300 hover:shadow-xl hover:scale-[1.03]"
          >
            Request Nepali Workforce
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
