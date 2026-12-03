"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Landmark } from "lucide-react";

export default function StorySection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-primarymain/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primarymain ring-1 ring-inset ring-primarymain/20">
              <Landmark className="h-3.5 w-3.5" />
              Our Story
            </span>

            <h2 className="mt-8 text-4xl font-extrabold text-textforeground sm:text-5xl">
              Connecting Nepali talent
              <span className="block text-primarymain">with the world.</span>
            </h2>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-foreground">
              <p>
                Our agency was founded on a simple belief: every Nepali worker
                deserves a safe, legal and fairly-paid opportunity abroad — and
                every employer deserves workers they can rely on.
              </p>
              <p>
                As a government-licensed foreign employment agency, we work
                only with demands approved by the Department of Foreign
                Employment, Nepal. No shortcuts, no hidden charges — just an
                honest, transparent process from application to deployment.
              </p>
              <p>
                Today, we partner with employers across the Gulf, Europe and
                Asia, and we have helped thousands of Nepali workers build
                better futures for themselves and their families.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-primarymain/5 p-5 ring-1 ring-inset ring-primarymain/10">
                <h3 className="text-sm font-bold uppercase tracking-wider text-primarymain">
                  Our Mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  To connect Nepal&apos;s skilled and unskilled workforce with
                  global opportunities through ethical recruitment,
                  transparency and worker welfare.
                </p>
              </div>
              <div className="rounded-2xl bg-primarymain/5 p-5 ring-1 ring-inset ring-primarymain/10">
                <h3 className="text-sm font-bold uppercase tracking-wider text-primarymain">
                  Our Vision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  To be the most trusted recruitment agency in Nepal — for
                  workers, employers and the families who depend on both.
                </p>
              </div>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <Link
                href="/jobs"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-textforeground transition-colors hover:text-primarymain"
              >
                Browse current openings
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative h-[420px] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-gray-950/10">
              <Image
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop"
                alt="Workers preparing for overseas employment"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 flex items-center gap-4 rounded-2xl bg-linear-to-br from-primarymain to-secondarymain px-6 py-5 shadow-2xl shadow-primarymain/30 sm:-left-6">
              <span className="text-3xl font-extrabold text-white">15+</span>
              <span className="text-xs font-medium uppercase tracking-wide text-white/85">
                Years Experience
                <br />
                Working
              </span>
            </div>
            <div className="absolute -bottom-4 -right-4 -z-10 h-32 w-32 rounded-2xl bg-primarymain/10 ring-1 ring-primarymain/20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
