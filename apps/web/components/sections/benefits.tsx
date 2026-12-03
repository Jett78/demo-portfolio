"use client";

import { motion } from "framer-motion";
import { BadgeCheck, GraduationCap, ReceiptText } from "lucide-react";

const benefits = [
  {
    icon: BadgeCheck,
    number: "01",
    title: "Verified Government Demands",
    description:
      "Every job we publish comes from a demand approved by the Department of Foreign Employment, Nepal — with a genuine LT number you can verify.",
  },
  {
    icon: ReceiptText,
    number: "02",
    title: "Transparent Cost, No Hidden Fees",
    description:
      "You see the full, government-approved cost before you commit. No hidden charges, no surprises — everything in writing.",
  },
  {
    icon: GraduationCap,
    number: "03",
    title: "Training & Full Support",
    description:
      "Free pre-departure orientation, language and skills guidance, and a team that stays in touch until you are settled at work abroad.",
  },
];

export default function Benefits() {
  return (
    <section className="relative overflow-hidden bg-primarymain/5 py-24 sm:py-28">
      {/* Soft radial tint so the band doesn't feel flat */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,color-mix(in_srgb,var(--color-primarymain)_9%,transparent),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primarymain">
            The Benefits
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-textforeground sm:text-4xl">
            A recruitment partner that actually cares
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
            Foreign employment is a life-changing decision. We make it safe,
            clear and fully supported — for workers and employers alike.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12, duration: 0.45 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-xs ring-1 ring-gray-950/5 transition-all duration-300 hover:shadow-xs hover:ring-primarymain/25"
            >
              {/* Top gradient accent */}
              <div className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-primarymain to-secondarymain" />
              <span className="pointer-events-none absolute -top-2 right-4 text-[96px] font-extrabold leading-none text-primarymain/10">
                {benefit.number}
              </span>
              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-primarymain to-secondarymain shadow-xs transition-transform duration-300 group-hover:scale-105">
                  <benefit.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-6 text-lg font-bold text-textforeground">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {benefit.description}
                </p>
                <div className="mt-6 h-1 w-10 rounded-full bg-linear-to-r from-primarymain to-secondarymain" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
