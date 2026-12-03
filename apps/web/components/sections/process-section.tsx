"use client";

import { motion } from "framer-motion";
import { ClipboardCheck, FileSearch, Plane, UserSearch } from "lucide-react";

const steps = [
  {
    icon: FileSearch,
    title: "Requirement Analysis",
    description:
      "We study the employer's demand, verify it with the Department of Foreign Employment and publish it with a genuine LT number.",
  },
  {
    icon: UserSearch,
    title: "Candidate Sourcing",
    description:
      "Applications are collected from across Nepal and matched against the employer's requirements, skills and experience criteria.",
  },
  {
    icon: ClipboardCheck,
    title: "Screening & Evaluation",
    description:
      "Shortlisted candidates go through interviews, trade tests, medical checks and document verification.",
  },
  {
    icon: Plane,
    title: "Placement & Follow-up",
    description:
      "Visa processing, orientation and travel are arranged — and we stay in touch after deployment to make sure everything is on track.",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primarymain">
            How It Works
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-textforeground sm:text-4xl">
            Our recruitment process
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
            A clear, four-step process that takes a candidate from application
            to a safe, legal placement abroad.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
              viewport={{ once: true }}
              className="relative rounded-3xl bg-white p-7 shadow-sm ring-1 ring-gray-950/5 transition-all duration-300 hover:shadow-lg"
            >
              <span className="text-xs font-extrabold uppercase tracking-widest text-secondarymain">
                Step {i + 1}
              </span>
              <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-primarymain to-secondarymain shadow-lg shadow-primarymain/20">
                <step.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-5 text-base font-bold text-textforeground">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl bg-primarymain/5 px-6 py-5 text-center ring-1 ring-inset ring-primarymain/10">
          <p className="text-sm leading-relaxed text-primarymain">
            <span className="font-bold">Compliance & Transparency:</span> every
            step of our process follows the rules of the Department of Foreign
            Employment, Government of Nepal — from demand approval to the final
            labour permit.
          </p>
        </div>
      </div>
    </section>
  );
}
