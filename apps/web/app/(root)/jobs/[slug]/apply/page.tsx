import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Building2, ChevronRight, MapPin, Wallet } from "lucide-react";
import { getJobBySlug } from "@/actions/job-action";
import { formatSalary } from "@/components/cards/job-card";
import ApplicantForm from "@/components/forms/applicant-form";

interface ApplyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ApplyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  return {
    title: job ? `Apply — ${job.title}` : "Apply",
    description: job
      ? `Apply for ${job.title} at ${job.company} in ${job.country?.name || ""}.`
      : "",
  };
}

export default async function ApplyPage({ params }: ApplyPageProps) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) notFound();

  const salary = formatSalary(job);

  return (
    <div className="min-h-screen bg-slate-50 pt-28 sm:pt-36">
      <div className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap items-center gap-1.5 text-sm text-gray-500">
          <Link href="/" className="transition-colors hover:text-primarymain">
            Home
          </Link>
          <ChevronRight className="h-4 w-4 text-gray-300" />
          <Link href="/jobs" className="transition-colors hover:text-primarymain">
            Jobs
          </Link>
          <ChevronRight className="h-4 w-4 text-gray-300" />
          <Link
            href={`/jobs/${job.slug}`}
            className="transition-colors hover:text-primarymain"
          >
            {job.title}
          </Link>
          <ChevronRight className="h-4 w-4 text-gray-300" />
          <span className="font-medium text-gray-800">Apply</span>
        </nav>

        {/* Job summary header */}
        <div className="mt-6 rounded-3xl bg-slate-950 p-7 sm:p-9">
          <span className="inline-flex items-center rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-secondarymain">
            You are applying for
          </span>
          <h1 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
            {job.title}
          </h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-white/70">
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="h-4 w-4 text-secondarymain" />
              {job.company}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-secondarymain" />
              {job.country?.flagEmoji ? `${job.country.flagEmoji} ` : ""}
              {job.country?.name || "—"}
            </span>
            {salary && (
              <span className="inline-flex items-center gap-1.5">
                <Wallet className="h-4 w-4 text-secondarymain" />
                {salary}
              </span>
            )}
            {job.ltNumber && <span>LT: {job.ltNumber}</span>}
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-gray-200 bg-white p-6 sm:p-9">
          <h2 className="text-xl font-bold text-textforeground">Application form</h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-500">
            Fill in your details carefully — our team will contact you on the
            phone number you provide if you are shortlisted.
          </p>
          <div className="mt-8">
            <ApplicantForm job={job} />
          </div>
        </div>
      </div>
    </div>
  );
}
