import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getJobCountries } from "@/actions/job-country-action";
import { getJobCountsByCountry } from "@/actions/job-action";
import type { JobCountry, JobRegion } from "@/types/job-country";

const REGION_LABELS: Record<JobRegion, string> = {
  GULF: "Gulf Countries",
  EUROPE: "Europe",
  ASIA: "Asia & Others",
  OTHER: "Other Destinations",
};

const REGION_ORDER: JobRegion[] = ["GULF", "EUROPE", "ASIA", "OTHER"];

export default async function CountriesSection() {
  const [countries, counts] = await Promise.all([
    getJobCountries(),
    getJobCountsByCountry(),
  ]);

  if (countries.length === 0) return null;

  const countMap = new Map(counts.map((c) => [c.countryId, c.count]));

  const grouped = REGION_ORDER.map((region) => ({
    region,
    countries: countries.filter((c) => c.region === region),
  })).filter((group) => group.countries.length > 0);

  return (
    <section className="bg-slate-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primarymain">
            Our Reach
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-textforeground sm:text-4xl">
            Jobs across the globe
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
            We place Nepali workers with verified employers across the Gulf,
            Europe and Asia. Pick a destination to see current openings.
          </p>
        </div>

        <div className="mt-14 space-y-12">
          {grouped.map((group) => (
            <div key={group.region}>
              <h3 className="text-center text-xs font-bold uppercase tracking-[0.25em] text-gray-400">
                {REGION_LABELS[group.region]}
              </h3>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {group.countries.map((country: JobCountry) => {
                  const count = countMap.get(country.id) || 0;
                  return (
                    <Link
                      key={country.id}
                      href={`/jobs?countryId=${country.id}`}
                      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-xs ring-1 ring-gray-950/5 transition-all duration-300 hover:shadow-xs hover:ring-primarymain/25"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        {country.imageKey ? (
                          <Image
                            src={country.imageKey}
                            alt={country.name}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-primarymain/5">
                            <span className="text-6xl leading-none">
                              {country.flagEmoji || "🌐"}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-3 p-5">
                        <div className="min-w-0">
                          <p className="truncate text-base font-semibold text-textforeground transition-colors group-hover:text-primarymain">
                            {country.name}
                          </p>
                          <span className="mt-1.5 inline-flex rounded-full bg-primarymain/5 px-2.5 py-0.5 text-xs font-bold text-primarymain">
                            {count} {count === 1 ? "job" : "jobs"}
                          </span>
                        </div>
                        <ArrowRight className="ml-auto h-5 w-5 shrink-0 text-gray-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-primarymain" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primarymain transition-all hover:gap-3"
          >
            Browse all jobs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
