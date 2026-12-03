import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getJobs } from "@/actions/job-action";
import JobCard from "@/components/cards/job-card";

export default async function FeaturedJobs() {
  const { jobs } = await getJobs({ featured: true, take: 6 });

  if (jobs.length === 0) return null;

  return (
    <section className="bg-slate-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primarymain/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primarymain ring-1 ring-inset ring-primarymain/20">
              Latest Openings
            </span>
            <h2 className="mt-6 text-3xl font-extrabold text-textforeground sm:text-4xl">
              Featured job <span className="text-primarymain">opportunities</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
              Government-approved demands from verified overseas employers.
              Apply today and start your journey abroad.
            </p>
          </div>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-primarymain to-secondarymain px-6 py-3 text-sm font-semibold text-white shadow-xs shadow-primarymain/25 transition-all duration-300 hover:shadow-xs hover:scale-[1.03]"
          >
            View All Jobs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
}
