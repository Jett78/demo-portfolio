import { getJobById } from "@/actions/job-action";
import { JobForm } from "@/components/dashboard/job-form";
import NoData from "@/components/no-data";
import BreadCrumbs from "@/components/ui/bread-crumbs";

export const metadata = {
  title: "Edit Job | Dashboard",
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditJobPage({ params }: PageProps) {
  const { id } = await params;
  const job = await getJobById(id);

  return (
    <div className="space-y-6">
      <div className="mb-8 flex flex-wrap justify-between gap-x-8 gap-y-6">
        <h2 className="text-lg font-black tracking-tight text-primarymain">Edit Job</h2>
        <BreadCrumbs path="jobs" page="Edit" />
      </div>
      {job ? <JobForm job={job} /> : <NoData title="Job" />}
    </div>
  );
}
