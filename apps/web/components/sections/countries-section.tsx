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

        <div className="mt-14 space-y-10">
          {grouped.map((group) => (
            <div key={group.region}>
              <h3 className="text-center text-xs font-bold uppercase tracking-[0.25em] text-gray-400">
                {REGION_LABELS[group.region]}
              </h3>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                {group.countries.map((country: JobCountry) => {
                  const count = countMap.get(country.id) || 0;
                  return (
                    <Link
                      key={country.id}
                      href={`/jobs?countryId=${country.id}`}
                      className="group inline-flex items-center gap-2.5 rounded-full bg-white py-2.5 pl-4 pr-5 shadow-sm ring-1 ring-gray-950/5 transition-all duration-300 hover:shadow-lg hover:ring-primarymain/25"
                    >
                      {country.imageKey ? (
                        <Image
                          src={country.imageKey}
                          alt={country.name}
                          width={28}
                          height={28}
                          className="h-7 w-7 rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-xl leading-none">
                          {country.flagEmoji || "🌐"}
                        </span>
                      )}
                      <span className="text-sm font-semibold text-gray-800 group-hover:text-primarymain">
                        {country.name}
                      </span>
                      <span className="rounded-full bg-primarymain/5 px-2 py-0.5 text-xs font-bold text-primarymain">
                        {count} {count === 1 ? "job" : "jobs"}
                      </span>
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
