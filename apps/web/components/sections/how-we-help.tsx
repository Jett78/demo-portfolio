"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const checklist = [
  "Government-licensed demands only",
  "Transparent cost — no hidden fees",
  "Free pre-departure orientation & training",
  "Support until deployment and beyond",
];

const avatars = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop",
];

export default function HowWeHelp() {
  return (
    <section className="overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Photo collage */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-72 overflow-hidden rounded-3xl">
                <Image
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=800&auto=format&fit=crop"
                  alt="Workers preparing for overseas employment"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative mt-10 h-72 overflow-hidden rounded-3xl">
                <Image
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop"
                  alt="Candidate in an interview"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="relative mx-auto -mt-6 h-52 w-3/4 overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=900&auto=format&fit=crop"
                alt="Our team guiding candidates"
                fill
                className="object-cover"
              />
            </div>
            {/* Experience badge */}
            <div className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/3 flex-col items-center justify-center rounded-3xl bg-linear-to-br from-primarymain to-secondarymain text-center shadow-2xl shadow-primarymain/30">
              <span className="text-3xl font-extrabold text-white">15+</span>
              <span className="px-2 text-[11px] font-medium uppercase tracking-wide text-white/85">
                Years Experience Working
              </span>
            </div>
          </motion.div>

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primarymain">
              How We Help
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-textforeground sm:text-4xl">
              Your one-stop solution for foreign employment
            </h2>
            <p className="mt-5 text-base leading-relaxed text-gray-600">
              From the first application to the day you fly, our agency handles
              every step of the process — documentation, medical, visa,
              orientation and travel — so candidates and employers can move
              forward with complete confidence.
            </p>

            <ul className="mt-8 space-y-3.5">
              {checklist.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-sm font-medium text-gray-800"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-primarymain" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-primarymain to-secondarymain px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primarymain/25 transition-all duration-300 hover:shadow-xl hover:scale-[1.03]"
              >
                Explore Our Solutions
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {avatars.map((src, i) => (
                    <Image
                      key={i}
                      src={src}
                      alt="Deployed worker"
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full border-2 border-white object-cover"
                    />
                  ))}
                </div>
                <p className="text-sm font-medium text-gray-600">
                  Join our <span className="font-bold text-textforeground">36,000+</span>
                  <br className="hidden sm:block" /> deployed workers
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
