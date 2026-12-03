"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Briefcase, Search, ShieldCheck } from "lucide-react";
import type { JobCountry } from "@/types/job-country";
import type { JobCategory } from "@/types/job-category";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

interface HeroProps {
  countries: JobCountry[];
  categories: JobCategory[];
}

export function Hero({ countries, categories }: HeroProps) {
  const router = useRouter();
  const [keyword, setKeyword] = React.useState("");
  const [countryId, setCountryId] = React.useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set("search", keyword.trim());
    if (countryId) params.set("countryId", countryId);
    const query = params.toString();
    router.push(query ? `/jobs?${query}` : "/jobs");
  };

  return (
    <section className="relative overflow-hidden bg-linear-to-br from-primarymain/5 via-white to-secondarymain/10">
      {/* Dot grid decoration */}
      <div
        className="absolute right-10 top-24 hidden h-48 w-48 opacity-40 lg:block"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1.5px 1.5px, var(--color-primarymain) 1.5px, transparent 0)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-primarymain/10/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pt-26 md:pt-36 pb-20 sm:px-6 sm:pt-40 lg:px-8 lg:pb-28">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left content */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2 rounded-full border border-primarymain/10 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primarymain shadow-xs backdrop-blur-sm">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primarymain/10">
                  <ShieldCheck className="h-3 w-3 text-primarymain" />
                </span>
                Connecting Talent and Opportunity
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-7 text-4xl font-extrabold leading-[1.3] tracking-tight capitalize text-textforeground sm:text-5xl xl:text-[2.8rem]"
            >
              Connecting Nepali talent with{" "}
              <span className="bg-linear-to-r from-primarymain to-secondarymain bg-clip-text text-transparent">
                global opportunities
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg"
            >
              A government-licensed manpower agency helping skilled and
              hardworking Nepali workers find verified overseas jobs — and
              helping employers worldwide hire talent they can trust.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/jobs"
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-primarymain to-secondarymain px-7 py-3.5 text-sm font-semibold text-white shadow-xs shadow-primarymain/25 transition-all duration-300 hover:shadow-xs hover:shadow-primarymain/30 hover:scale-[1.03]"
              >
                <Briefcase className="h-4 w-4" />
                I Want to Apply
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-7 py-3.5 text-sm font-semibold text-gray-800 transition-all duration-300 hover:border-primarymain hover:text-primarymain"
              >
                I Want to Hire
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            {/* Job search bar */}
            <motion.form
              variants={item}
              onSubmit={handleSearch}
              className="mt-10 flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-xs shadow-primarymain/5 ring-1 ring-gray-950/5 sm:flex-row sm:items-center sm:rounded-full"
            >
              <label className="flex flex-1 items-center gap-2 px-3">
                <Search className="h-4 w-4 shrink-0 text-gray-400" />
                <input
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Job title, company, LT number…"
                  className="w-full bg-transparent py-2.5 text-sm text-gray-800 outline-none placeholder:text-gray-400"
                />
              </label>
              <select
                value={countryId}
                onChange={(e) => setCountryId(e.target.value)}
                className="rounded-full bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none sm:w-44"
                aria-label="Country"
              >
                <option value="">All Countries</option>
                {countries.map((country) => (
                  <option key={country.id} value={country.id}>
                    {country.name}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="rounded-full bg-slate-950 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Search Jobs
              </button>
            </motion.form>

            {/* Category pills */}
            {categories.length > 0 && (
              <motion.div
                variants={item}
                className="mt-5 flex flex-wrap items-center gap-2"
              >
                <span className="text-xs font-medium text-gray-500">
                  Popular:
                </span>
                {categories.slice(0, 6).map((category) => (
                  <Link
                    key={category.id}
                    href={`/jobs?categoryId=${category.id}`}
                    className="rounded-full border border-primarymain/10 bg-white px-3.5 py-1.5 text-xs font-medium text-gray-700 transition-all hover:border-primarymain hover:text-primarymain"
                  >
                    {category.name}
                  </Link>
                ))}
              </motion.div>
            )}
          </motion.div>

          {/* Right — diamond photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto hidden w-full max-w-md sm:block lg:max-w-none"
          >
            <div className="relative mx-auto aspect-square w-[68%]">
              <div className="absolute inset-0 rotate-45 overflow-hidden rounded-[2.5rem] shadow-xs shadow-primarymain/20 ring-1 ring-gray-950/10">
                <Image
                  src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop"
                  alt="Our team connecting talent with employers"
                  fill
                  className="-rotate-45 scale-[1.42] object-cover"
                  priority
                />
              </div>
              {/* Blue circle accent */}
              <div className="absolute -bottom-8 -left-8 flex h-28 w-28 items-center justify-center rounded-full bg-linear-to-br from-primarymain to-secondarymain text-center shadow-xs shadow-primarymain/30">
                <div className="px-2 text-white">
                  <p className="text-xl font-extrabold leading-none">15+</p>
                  <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-white/85">
                    Years of trust
                  </p>
                </div>
              </div>
              {/* Floating card */}
              <div className="absolute -right-4 top-6 rounded-2xl bg-white px-4 py-3 shadow-xs ring-1 ring-gray-950/5">
                <p className="text-lg font-extrabold leading-none text-textforeground">
                  36,000+
                </p>
                <p className="mt-1 text-[11px] font-medium text-gray-500">
                  Workers deployed
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
