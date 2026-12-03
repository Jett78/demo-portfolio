import { getPageSeoForMetadata } from "@/actions/page-seo-action";
import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, ChevronLeft, ChevronRight, FileUp } from "lucide-react";
import { getJobs } from "@/actions/job-action";
import { getJobCountries } from "@/actions/job-country-action";
import { getJobCategories } from "@/actions/job-category-action";
import { getCompanyProfile } from "@/actions/company-profile-action";
import JobCard from "@/components/cards/job-card";
import JobFilters from "@/components/sections/job-filters";
import NoData from "@/components/no-data";
import { LICENCE_TEXT } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeoForMetadata("/jobs");

  return {
    title: seo?.metaTitle ?? "Jobs",
    description:
      seo?.metaDescription ??
      "Browse verified, government-approved overseas job demands and apply online.",
    openGraph: {
      title: seo?.ogTitle ?? seo?.metaTitle ?? "Jobs",
      description: seo?.ogDescription ?? seo?.metaDescription ?? "",
      images: seo?.ogImageKey ? [{ url: seo.ogImageKey }] : [],
    },
  };
}

const TAKE = 9;

interface JobsPageProps {
  searchParams: Promise<{
    search?: string;
    countryId?: string;
    categoryId?: string;
    jobType?: string;
    page?: string;
  }>;
}

export default async function JobsPage({ searchParams }: JobsPageProps) {
  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page || "1", 10) || 1);
  const skip = (page - 1) * TAKE;

  const [result, countries, categories, company] = await Promise.all([
    getJobs({
      skip,
      take: TAKE,
      search: params.search,
      countryId: params.countryId,
      categoryId: params.categoryId,
      jobType: params.jobType,
    }),
    getJobCountries(),
    getJobCategories(),
    getCompanyProfile(),
  ]);

  const totalPages = Math.max(1, Math.ceil(result.total / TAKE));

  const pageHref = (target: number) => {
    const query = new URLSearchParams();
    if (params.search) query.set("search", params.search);
    if (params.countryId) query.set("countryId", params.countryId);
    if (params.categoryId) query.set("categoryId", params.categoryId);
    if (params.jobType) query.set("jobType", params.jobType);
    if (target > 1) query.set("page", String(target));
    const qs = query.toString();
    return qs ? `/jobs?${qs}` : "/jobs";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-primarymain pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-secondarymain/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-secondarymain/10 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/80 ring-1 ring-inset ring-white/10">
              <Briefcase className="h-3.5 w-3.5" />
              Jobs
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Browse job
              <span className="block text-white/80">opportunities abroad.</span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-white/75">
              Licensed and authorized agency ({LICENCE_TEXT.replace("Govt. Licence No: ", "Licence No. ")}).
              Every demand below is government-approved — apply with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Filters + listing */}
      <section className="bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <JobFilters
            countries={countries}
            categories={categories}
            initial={{
              search: params.search,
              countryId: params.countryId,
              categoryId: params.categoryId,
              jobType: params.jobType,
            }}
          />

          <p className="mt-8 text-sm font-medium text-gray-500">
            {result.total} {result.total === 1 ? "job" : "jobs"} found
          </p>

          {result.jobs.length > 0 ? (
            <>
              <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {result.jobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-2">
                  {page > 1 && (
                    <Link
                      href={pageHref(page - 1)}
                      className="inline-flex items-center gap-1 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-primarymain hover:text-primarymain"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Previous
                    </Link>
                  )}
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (p) => (
                      <Link
                        key={p}
                        href={pageHref(p)}
                        className={
                          p === page
                            ? "inline-flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-r from-primarymain to-secondarymain text-sm font-semibold text-white"
                            : "inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-sm font-medium text-gray-700 transition-colors hover:border-primarymain hover:text-primarymain"
                        }
                      >
                        {p}
                      </Link>
                    )
                  )}
                  {page < totalPages && (
                    <Link
                      href={pageHref(page + 1)}
                      className="inline-flex items-center gap-1 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-primarymain hover:text-primarymain"
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              )}
            </>
          ) : (
            <div className="mt-5">
              <NoData title="jobs matching your search" />
            </div>
          )}

          {/* General apply band */}
          <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl bg-slate-950 px-8 py-10 sm:flex-row">
            <div>
              <h3 className="text-xl font-bold text-white">
                Don&apos;t see the right role?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                Drop off your CV with a general application and we will contact
                you when a matching demand opens.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/apply"
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-primarymain to-secondarymain px-6 py-3 text-sm font-semibold text-white shadow-xs shadow-primarymain/25 transition-all duration-300 hover:shadow-xs hover:scale-[1.03]"
              >
                <FileUp className="h-4 w-4" />
                General Apply
              </Link>
              {company?.whatsappNumber && (
                <Link
                  href={`https://wa.me/${company.whatsappNumber}`}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Talk to Our Experts
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
