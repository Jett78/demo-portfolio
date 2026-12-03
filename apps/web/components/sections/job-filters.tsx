"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { JobCountry } from "@/types/job-country";
import type { JobCategory } from "@/types/job-category";

interface JobFiltersProps {
  countries: JobCountry[];
  categories: JobCategory[];
  initial: {
    search?: string;
    countryId?: string;
    categoryId?: string;
    jobType?: string;
  };
}

const JOB_TYPES = ["Full-time", "Contract", "Part-time"];

const inputClasses =
  "w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-primarymain focus:bg-white focus:ring-2 focus:ring-primarymain/20";

export default function JobFilters({
  countries,
  categories,
  initial,
}: JobFiltersProps) {
  const router = useRouter();
  const [search, setSearch] = React.useState(initial.search || "");
  const [countryId, setCountryId] = React.useState(initial.countryId || "");
  const [categoryId, setCategoryId] = React.useState(initial.categoryId || "");
  const [jobType, setJobType] = React.useState(initial.jobType || "");

  const hasFilters = Boolean(search || countryId || categoryId || jobType);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (countryId) params.set("countryId", countryId);
    if (categoryId) params.set("categoryId", categoryId);
    if (jobType) params.set("jobType", jobType);
    const query = params.toString();
    router.push(query ? `/jobs?${query}` : "/jobs");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-950/5"
    >
      <div className="flex items-center gap-2 text-sm font-semibold text-textforeground">
        <SlidersHorizontal className="h-4 w-4 text-primarymain" />
        Find a job
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <label className="relative block md:col-span-2 xl:col-span-2">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Job title, company, LT number…"
            className={`${inputClasses} pl-10`}
          />
        </label>

        <select
          value={countryId}
          onChange={(e) => setCountryId(e.target.value)}
          className={inputClasses}
          aria-label="Country"
        >
          <option value="">All Countries</option>
          {countries.map((country) => (
            <option key={country.id} value={country.id}>
              {country.name}
            </option>
          ))}
        </select>

        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className={inputClasses}
          aria-label="Category"
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        <select
          value={jobType}
          onChange={(e) => setJobType(e.target.value)}
          className={inputClasses}
          aria-label="Job type"
        >
          <option value="">All Job Types</option>
          {JOB_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-primarymain to-secondarymain px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primarymain/25 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
        >
          <Search className="h-4 w-4" />
          Search Jobs
        </button>
        {hasFilters && (
          <button
            type="button"
            onClick={() => router.push("/jobs")}
            className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:border-gray-300 hover:text-textforeground"
          >
            <X className="h-4 w-4" />
            Clear filters
          </button>
        )}
      </div>
    </form>
  );
}
