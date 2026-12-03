import { getPageSeoForMetadata } from "@/actions/page-seo-action";
import type { Metadata } from "next";
import { FileUp } from "lucide-react";
import { getJobs } from "@/actions/job-action";
import ApplicantForm from "@/components/forms/applicant-form";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeoForMetadata("/apply");

  return {
    title: seo?.metaTitle ?? "General Application",
    description:
      seo?.metaDescription ??
      "Submit a general application and we will contact you when a matching overseas job demand opens.",
    openGraph: {
      title: seo?.ogTitle ?? seo?.metaTitle ?? "General Application",
      description: seo?.ogDescription ?? seo?.metaDescription ?? "",
      images: seo?.ogImageKey ? [{ url: seo.ogImageKey }] : [],
    },
  };
}

export default async function GeneralApplyPage() {
  const { jobs } = await getJobs({ take: 100 });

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
              <FileUp className="h-3.5 w-3.5" />
              General Application
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Drop off your CV,
              <span className="block text-white/80">we&apos;ll find your match.</span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-white/75">
              Not applying for a specific demand? Submit your details once and
              our team will contact you when a suitable job opens.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-9">
            <h2 className="text-xl font-bold text-textforeground">Application form</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              Choose a job if you have one in mind, or leave it as a general
              application.
            </p>
            <div className="mt-8">
              <ApplicantForm jobs={jobs} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
