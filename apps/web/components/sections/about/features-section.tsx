"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Globe2,
  FileCheck2,
  GraduationCap,
  ReceiptText,
  HeartHandshake,
} from "lucide-react";
import PageHeader from "@/components/ui/page-header";

const features = [
  {
    icon: ShieldCheck,
    title: "Licensed & Compliant",
    description:
      "A government-licensed agency working only with DoFE-approved demands and genuine LT numbers.",
  },
  {
    icon: Globe2,
    title: "Global Employer Network",
    description:
      "Trusted employer partners across the Gulf, Europe and Asia, built over years of reliable placements.",
  },
  {
    icon: FileCheck2,
    title: "End-to-End Processing",
    description:
      "Documentation, medical, visa, labour permit and travel — every step handled by our own team.",
  },
  {
    icon: GraduationCap,
    title: "Training & Orientation",
    description:
      "Free pre-departure orientation plus language and skills guidance so workers arrive prepared.",
  },
  {
    icon: ReceiptText,
    title: "Transparent Pricing",
    description:
      "Government-approved costs, shared in writing before you commit. No hidden fees, ever.",
  },
  {
    icon: HeartHandshake,
    title: "Post-Deployment Support",
    description:
      "We stay in touch with workers and employers after placement to resolve issues quickly and fairly.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative sm:py-26 py-16 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <PageHeader
            subtitle="What We Do"
            title="Everything you need. Nothing hidden."
            desc="A complete foreign-employment service — ethical, compliant and built around the welfare of every worker we send."
          />
        </motion.div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                viewport={{ once: true }}
                className="group relative rounded-2xl bg-white p-8 shadow-xs ring-1 ring-gray-900/5 transition-all hover:shadow-xs hover:shadow-primarymain/10/60 hover:-translate-y-0.5"
              >
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primarymain to-secondarymain text-white shadow-xs shadow-primarymain/20">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-textforeground">{feature.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-gray-500">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
