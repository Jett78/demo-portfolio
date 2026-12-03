import { JobCountryForm } from "@/components/dashboard/job-country-form";
import BreadCrumbs from "@/components/ui/bread-crumbs";

export const metadata = {
  title: "New Country | Dashboard",
};

export default function NewCountryPage() {
  return (
    <div className="space-y-6">
      <div className="mb-8 flex flex-wrap justify-between gap-x-8 gap-y-6">
        <h2 className="text-lg font-black tracking-tight text-primarymain">Create New Country</h2>
        <BreadCrumbs path="countries" page="Add" />
      </div>
      <JobCountryForm />
    </div>
  );
}
