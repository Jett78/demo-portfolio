import { getJobCountryById } from "@/actions/job-country-action";
import { JobCountryForm } from "@/components/dashboard/job-country-form";
import NoData from "@/components/no-data";
import BreadCrumbs from "@/components/ui/bread-crumbs";

export const metadata = {
  title: "Edit Country | Dashboard",
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditCountryPage({ params }: PageProps) {
  const { id } = await params;
  const jobCountry = await getJobCountryById(id);

  return (
    <div className="space-y-6">
      <div className="mb-8 flex flex-wrap justify-between gap-x-8 gap-y-6">
        <h2 className="text-lg font-black tracking-tight text-primarymain">Edit Country</h2>
        <BreadCrumbs path="countries" page="Edit" />
      </div>
      {jobCountry ? <JobCountryForm jobCountry={jobCountry} /> : <NoData title="Country" />}
    </div>
  );
}
