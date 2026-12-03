import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Building2,
  CalendarDays,
  Check,
  ChevronRight,
  Clock,
  MapPin,
  ShieldCheck,
  User,
  Users,
  Wallet,
} from "lucide-react";
import { getJobBySlug, getSimilarJobs } from "@/actions/job-action";
import { getCompanyProfile } from "@/actions/company-profile-action";
import JobCard, { formatSalary } from "@/components/cards/job-card";
import { formatDate } from "@/lib/utils";
import { LICENCE_TEXT } from "@/lib/site";

interface JobDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: JobDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  return {
    title: job ? `${job.title} — ${job.country?.name || "Jobs"}` : "Job",
    description: job
      ? `${job.title} at ${job.company} in ${job.country?.name || ""}. Apply through a government-licensed manpower agency.`
      : "",
  };
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { slug } = await params;
  const [job, company] = await Promise.all([
    getJobBySlug(slug),
    getCompanyProfile(),
  ]);

  if (!job) notFound();

  const similar = await getSimilarJobs(slug);
  const salary = formatSalary(job);

  const summaryItems = [
    { label: "Location", value: job.country?.name || "—" },
    { label: "Company", value: job.company },
    { label: "LT Number", value: job.ltNumber || "—" },
    { label: "Gender", value: job.gender },
    { label: "Job Type", value: job.jobType },
    {
      label: "Vacancies",
      value: `${job.vacancies} ${job.vacancies === 1 ? "position" : "positions"}`,
    },
    {
      label: "Deadline",
      value: job.deadline ? formatDate(job.deadline) : "Open",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-28 sm:pt-36">
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-1.5 text-sm text-gray-500">
          <Link href="/" className="transition-colors hover:text-primarymain">
            Home
          </Link>
          <ChevronRight className="h-4 w-4 text-gray-300" />
          <Link href="/jobs" className="transition-colors hover:text-primarymain">
            Jobs
          </Link>
          <ChevronRight className="h-4 w-4 text-gray-300" />
          <span className="font-medium text-gray-800">{job.title}</span>
        </nav>

        {/* Header */}
        <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-primarymain px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {job.jobType}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-textforeground sm:text-4xl">
              {job.title}
            </h1>
            <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-gray-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primarymain" />
                {job.country?.flagEmoji ? `${job.country.flagEmoji} ` : ""}
                {job.country?.name || "—"}
              </span>
              {job.postedDate && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-primarymain" />
                  Posted: {formatDate(job.postedDate)}
                </span>
              )}
              {job.ltNumber && <span>LT: {job.ltNumber}</span>}
              {job.category && <span>{job.category.name}</span>}
            </p>
          </div>
          <Link
            href={`/jobs/${job.slug}/apply`}
            className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-primarymain to-secondarymain px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primarymain/25 transition-all duration-300 hover:shadow-xl hover:scale-[1.03]"
          >
            Apply for this Job
          </Link>
        </div>

        {/* Summary tiles */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-950/5">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400">
              <Building2 className="h-4 w-4 text-primarymain" />
              Company
            </p>
            <p className="mt-2.5 text-base font-bold text-textforeground">
              {job.company}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-950/5">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400">
              <User className="h-4 w-4 text-primarymain" />
              Gender
            </p>
            <p className="mt-2.5 text-base font-bold text-textforeground">
              {job.gender}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-950/5">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400">
              <Wallet className="h-4 w-4 text-primarymain" />
              Salary
            </p>
            <p className="mt-2.5 text-base font-bold text-primarymain">
              {salary || "Negotiable"}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Main column */}
          <div className="space-y-8 lg:col-span-2">
            {job.requirements && (
              <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-gray-950/5">
                <h2 className="text-lg font-bold text-textforeground">Requirements</h2>
                <div className="mt-4 whitespace-pre-line text-sm leading-relaxed text-gray-600">
                  {job.requirements}
                </div>
                {(job.experience || job.education || job.ageMin || job.ageMax) && (
                  <dl className="mt-6 grid gap-4 border-t border-gray-100 pt-6 sm:grid-cols-3">
                    {job.experience && (
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wider text-gray-400">
                          Experience
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-gray-800">
                          {job.experience}
                        </dd>
                      </div>
                    )}
                    {job.education && (
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wider text-gray-400">
                          Education
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-gray-800">
                          {job.education}
                        </dd>
                      </div>
                    )}
                    {(job.ageMin || job.ageMax) && (
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wider text-gray-400">
                          Age Limit
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-gray-800">
                          {job.ageMin || "—"} – {job.ageMax || "—"} years
                        </dd>
                      </div>
                    )}
                  </dl>
                )}
              </div>
            )}

            {job.benefits && job.benefits.length > 0 && (
              <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-gray-950/5">
                <h2 className="text-lg font-bold text-textforeground">What We Offer</h2>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {job.benefits.map((benefit) => (
                    <span
                      key={benefit}
                      className="inline-flex items-center gap-1.5 rounded-full bg-primarymain/5 px-3.5 py-1.5 text-sm font-medium text-primarymain ring-1 ring-inset ring-primarymain/15"
                    >
                      <Check className="h-3.5 w-3.5 text-primarymain" />
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {job.newspaperAdImage && (
              <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-gray-950/5">
                <h2 className="text-lg font-bold text-textforeground">
                  Original Newspaper Advertisement
                </h2>
                <div className="relative mt-4 overflow-hidden rounded-xl ring-1 ring-gray-950/5">
                  <Image
                    src={job.newspaperAdImage}
                    alt={`Newspaper advertisement for ${job.title}`}
                    width={1200}
                    height={800}
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>
            )}

            {/* Trust box */}
            <div className="rounded-2xl bg-slate-950 p-7">
              <h2 className="flex items-center gap-2.5 text-lg font-bold text-white">
                <ShieldCheck className="h-5 w-5 text-secondarymain" />
                Government Authorized Agency
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                This demand is processed by a government-authorized manpower
                agency ({LICENCE_TEXT}) licensed by the Department of Foreign
                Employment, Government of Nepal. All recruitment follows the
                Foreign Employment Act — verify the LT number above before you
                pay anything.
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-gray-950/5">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Monthly Salary
                </p>
                <p className="mt-2 text-2xl font-extrabold text-primarymain">
                  {salary || "Negotiable"}
                </p>
                <p className="mt-1 text-sm text-gray-500">+ Benefits package</p>

                <Link
                  href={`/jobs/${job.slug}/apply`}
                  className="mt-6 flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-primarymain to-secondarymain px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primarymain/25 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
                >
                  Apply for this Job
                </Link>
                {company?.whatsappNumber && (
                  <Link
                    href={`https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(
                      `Hello, I am interested in the job "${job.title}" (LT: ${job.ltNumber || "—"}) in ${job.country?.name || ""}.`
                    )}`}
                    target="_blank"
                    className="mt-3 flex items-center justify-center gap-2 rounded-full border border-emerald-500 px-6 py-3.5 text-sm font-semibold text-emerald-600 transition-colors hover:bg-emerald-50"
                  >
                    Apply via WhatsApp
                  </Link>
                )}
              </div>

              <div className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-gray-950/5">
                <h3 className="flex items-center gap-2 text-base font-bold text-textforeground">
                  <Users className="h-4 w-4 text-primarymain" />
                  Job Summary
                </h3>
                <dl className="mt-5 space-y-3.5">
                  {summaryItems.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-start justify-between gap-4 text-sm"
                    >
                      <dt className="text-gray-400">{row.label}</dt>
                      <dd className="text-right font-medium text-gray-800">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                {job.deadline && (
                  <p className="mt-5 flex items-center gap-2 rounded-xl bg-primarymain/5 px-4 py-3 text-xs font-medium text-primarymain">
                    <CalendarDays className="h-4 w-4 shrink-0 text-primarymain" />
                    Apply before {formatDate(job.deadline)} — seats are limited
                    to the approved quota.
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>

        {/* Similar jobs */}
        {similar.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-extrabold text-textforeground">
              Similar jobs
            </h2>
            <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((similarJob) => (
                <JobCard key={similarJob.id} job={similarJob} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
