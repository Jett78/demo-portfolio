import { BrandForm } from "@/components/dashboard/brand-form";
import BreadCrumbs from "@/components/ui/bread-crumbs";

export const metadata = {
  title: "New Affiliated Company | Dashboard",
};

export default function NewBrandPage() {
  return (
    <div className="space-y-6">
      <div className="mb-8 flex flex-wrap justify-between gap-x-8 gap-y-6">
        <h2 className="text-lg font-black tracking-tight text-primarymain">Add Affiliated Company</h2>
        <BreadCrumbs path="brands" page="Add" label="Affiliated Companies" />
      </div>
      <BrandForm />
    </div>
  );
}
