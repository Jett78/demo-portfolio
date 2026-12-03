import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Hash,
  MapPin,
  Star,
  Users,
} from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { Job } from "@/types/job";

export function formatSalary(job: Job): string | null {
  if (!job.salaryAmount) return null;
  const amount = Number(job.salaryAmount).toLocaleString("en-US");
  return `${job.salaryCurrency} ${amount}/${job.salaryPeriod || "month"}`;
}

export default function JobCard({ job }: { job: Job }) {
  const salary = formatSalary(job);
  const benefits = job.benefits?.filter(Boolean) ?? [];

  return (
    <div className="group flex h-full flex-col rounded-2xl bg-white p-6 shadow-xs ring-1 ring-gray-950/5 transition-all duration-300 hover:shadow-xs hover:ring-primarymain/20">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primarymain/5 px-3 py-1 text-xs font-semibold text-primarymain ring-1 ring-inset ring-primarymain/20">
          <MapPin className="h-3.5 w-3.5" />
          {job.country?.flagEmoji ? `${job.country.flagEmoji} ` : ""}
          {job.country?.name || "—"}
        </span>
        <span className="flex shrink-0 items-center gap-2">
          {job.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-primarymain px-2.5 py-1 text-xs font-semibold text-white">
              <Star className="h-3 w-3 fill-current" />
              Featured
            </span>
          )}
          <span className="rounded-full bg-secondarymain/10 px-3 py-1 text-xs font-semibold text-secondarymain ring-1 ring-inset ring-secondarymain/20">
            {job.jobType}
          </span>
        </span>
      </div>

      <h3 className="mt-4 line-clamp-2 text-lg font-bold leading-snug text-textforeground transition-colors group-hover:text-primarymain">
        <Link href={`/jobs/${job.slug}`}>{job.title}</Link>
      </h3>

      <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-500">
        <Building2 className="h-4 w-4 shrink-0" />
        {job.company}
      </p>

      {salary && (
        <p className="mt-4 text-2xl font-extrabold text-primarymain">
          {salary}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-slate-500">
        {job.ltNumber && (
          <span className="inline-flex items-center gap-1.5">
            <Hash className="h-3.5 w-3.5 shrink-0" />
            LT {job.ltNumber}
          </span>
        )}
        <span className="inline-flex items-center gap-1.5">
          <Users className="h-3.5 w-3.5 shrink-0" />
          {job.vacancies} {job.vacancies === 1 ? "vacancy" : "vacancies"}
        </span>
        {job.deadline && (
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5 shrink-0" />
            {formatDate(job.deadline)}
          </span>
        )}
      </div>

      {benefits.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {benefits.slice(0, 3).map((benefit) => (
            <span
              key={benefit}
              className="rounded-full bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-gray-950/5"
            >
              {benefit}
            </span>
          ))}
          {benefits.length > 3 && (
            <span className="rounded-full bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-500 ring-1 ring-inset ring-gray-950/5">
              +{benefits.length - 3} more
            </span>
          )}
        </div>
      )}

      <div className="mt-6 flex-1" />

      <Link
        href={`/jobs/${job.slug}`}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primarymain px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-primarymain/90"
      >
        View & Apply
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
