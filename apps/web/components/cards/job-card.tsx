import Link from "next/link";
import { ArrowRight, Building2, CalendarDays, MapPin, Users } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { Job } from "@/types/job";

export function formatSalary(job: Job): string | null {
  if (!job.salaryAmount) return null;
  const amount = Number(job.salaryAmount).toLocaleString("en-US");
  return `${job.salaryCurrency} ${amount}/${job.salaryPeriod || "month"}`;
}

export default function JobCard({ job }: { job: Job }) {
  const salary = formatSalary(job);

  return (
    <div className="group flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-950/5 transition-all duration-300 hover:shadow-xl hover:ring-primarymain/20">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primarymain/5 px-3 py-1 text-xs font-semibold text-primarymain ring-1 ring-inset ring-primarymain/20">
          <MapPin className="h-3.5 w-3.5" />
          {job.country?.flagEmoji ? `${job.country.flagEmoji} ` : ""}
          {job.country?.name || "—"}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {job.jobType}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-bold leading-snug text-textforeground transition-colors group-hover:text-primarymain">
        <Link href={`/jobs/${job.slug}`}>{job.title}</Link>
      </h3>

      <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-500">
        <Building2 className="h-4 w-4 shrink-0" />
        {job.company}
      </p>

      {salary && (
        <p className="mt-4 text-xl font-extrabold text-primarymain">{salary}</p>
      )}

      <div className="mt-4 space-y-1.5 text-sm text-slate-500">
        {job.ltNumber && <p>LT No: {job.ltNumber}</p>}
        <p className="flex items-center gap-1.5">
          <Users className="h-4 w-4 shrink-0" />
          {job.vacancies} {job.vacancies === 1 ? "vacancy" : "vacancies"}
        </p>
        {job.deadline && (
          <p className="flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4 shrink-0" />
            Apply before {formatDate(job.deadline)}
          </p>
        )}
      </div>

      <div className="mt-6 flex-1" />

      <Link
        href={`/jobs/${job.slug}`}
        className="inline-flex items-center gap-2 text-sm font-semibold text-primarymain transition-all hover:gap-3"
      >
        View & Apply
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
