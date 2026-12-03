"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import PrimaryButton from "@/components/ui/primary-button";
import FileUpload from "@/components/ui/file-upload";
import FormField from "@/components/forms/form-field";
import { useCrud } from "@/hooks/useCRUD";
import { useForm } from "@/hooks/useForm";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import { API_ROUTES } from "@/config/api-routes";
import { revalidateJobCountries } from "@/actions/revalidate-action";
import SubmittingLoader from "@/components/dashboard/submitting-loader";
import type { JobCountryFormProps } from "@/types/components";

const REGIONS = ["GULF", "EUROPE", "ASIA", "OTHER"] as const;

const selectClassName =
  "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-50";

export function JobCountryForm({ jobCountry }: JobCountryFormProps) {
  const isEditing = !!jobCountry;

  const { create, put } = useCrud<Record<string, any>>({
    endpoint: API_ROUTES.JOB_COUNTRY,
    queryKey: "job-countries",
    isAuthenticated: true,
  });

  const { values, errors, setField } = useForm({
    name: jobCountry?.name || "",
    code: jobCountry?.code || "",
    flagEmoji: jobCountry?.flagEmoji || "",
    imageKey: jobCountry?.imageKey || "",
    region: jobCountry?.region || "OTHER",
    sortOrder: jobCountry?.sortOrder?.toString() || "",
    isActive: jobCountry?.isActive ?? true,
  });

  const [uploadKey, setUploadKey] = useState(0);

  const handleRemoveImage = () => {
    setField("imageKey", "");
    setUploadKey((key) => key + 1);
  };

  const isPending = isEditing ? put.isPending : create.isPending;

  const { onSuccess, onError } = useFormSubmit({
    entityName: "Country",
    redirectPath: "/dashboard/countries",
    entityId: jobCountry?.id,
    revalidateAction: async () => {
      await revalidateJobCountries();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload: Record<string, any> = {
      name: values.name,
      code: values.code || undefined,
      flagEmoji: values.flagEmoji || undefined,
      imageKey: values.imageKey,
      region: values.region,
      isActive: values.isActive,
    };

    if (isEditing && values.sortOrder !== "") {
      payload.sortOrder = parseInt(values.sortOrder, 10);
    }

    if (isEditing) {
      put.mutate({ id: jobCountry.id, data: payload }, { onSuccess, onError });
    } else {
      create.mutate(payload, { onSuccess, onError });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {isPending && <SubmittingLoader status={isEditing ? "Updating country" : "Creating country"} />}

      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Country Information</h3>
          <p className="text-xs text-slate-500 mt-1">Basic country details.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Name *"
            name="name"
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
            placeholder="e.g. Qatar"
            errors={errors.name}
          />
          <FormField
            label="Code"
            name="code"
            value={values.code}
            onChange={(e) => setField("code", e.target.value)}
            placeholder="e.g. QA"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Flag Emoji"
            name="flagEmoji"
            value={values.flagEmoji}
            onChange={(e) => setField("flagEmoji", e.target.value)}
            placeholder="e.g. 🇶🇦"
          />

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Region</label>
            <select
              name="region"
              value={values.region}
              onChange={(e) => setField("region", e.target.value)}
              className={selectClassName}
            >
              {REGIONS.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Country Image</h3>
          <p className="text-xs text-slate-500 mt-1">
            Upload a country image. Shown on the public site; the flag emoji is
            used when no image is set.
          </p>
        </div>

        <FileUpload
          key={uploadKey}
          defaultImage={values.imageKey}
          onSuccess={(url) => setField("imageKey", url)}
          returnType="url"
          folder="countries"
        />

        {values.imageKey && (
          <Button type="button" variant="outline" onClick={handleRemoveImage}>
            Remove image
          </Button>
        )}
      </div>

      {isEditing && (
        <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Settings</h3>
            <p className="text-xs text-slate-500 mt-1">Control display order and visibility.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label="Sort Order"
              name="sortOrder"
              type="number"
              value={values.sortOrder}
              onChange={(e) => setField("sortOrder", e.target.value)}
              placeholder="Auto-calculated"
            />

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Status</label>
              <select
                name="isActive"
                value={values.isActive ? "true" : "false"}
                onChange={(e) => setField("isActive", e.target.value === "true")}
                className={selectClassName}
              >
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-4">
        <PrimaryButton
          type="submit"
          text={isEditing ? "Update Country" : "Create Country"}
          disabled={isPending}
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => window.history.back()}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
