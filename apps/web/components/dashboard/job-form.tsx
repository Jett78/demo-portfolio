"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import PrimaryButton from "@/components/ui/primary-button";
import FormField from "@/components/forms/form-field";
import FileUpload from "@/components/ui/file-upload";
import { useCrud } from "@/hooks/useCRUD";
import { useForm } from "@/hooks/useForm";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import { API_ROUTES } from "@/config/api-routes";
import { revalidateJobs } from "@/actions/revalidate-action";
import SubmittingLoader from "@/components/dashboard/submitting-loader";
import { X, Plus } from "lucide-react";
import type { JobFormProps } from "@/types/components";
import type { JobCountry } from "@/types/job-country";
import type { JobCategory } from "@/types/job-category";

const JOB_TYPES = ["Full-time", "Contract", "Part-time"] as const;
const GENDERS = ["Any", "Male", "Female"] as const;
const STATUSES = ["draft", "active", "expired", "closed"] as const;

const selectClassName =
  "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-50";

export function JobForm({ job }: JobFormProps) {
  const isEditing = !!job;

  const { create, put } = useCrud<Record<string, any>>({
    endpoint: API_ROUTES.JOB,
    queryKey: "jobs",
    isAuthenticated: true,
  });

  const { getAllPaginated: getCountries } = useCrud<JobCountry>({
    endpoint: API_ROUTES.JOB_COUNTRY,
    queryKey: "job-countries",
    isAuthenticated: true,
  });

  const { getAllPaginated: getCategories } = useCrud<JobCategory>({
    endpoint: API_ROUTES.JOB_CATEGORY,
    queryKey: "job-categories",
    isAuthenticated: true,
  });

  const { data: countriesData } = getCountries({ take: 100, skip: 0 });
  const { data: categoriesData } = getCategories({ take: 100, skip: 0 });
  const countries = countriesData?.items || [];
  const categories = categoriesData?.items || [];

  const { values, handleChange, setField } = useForm({
    title: job?.title || "",
    slug: job?.slug || "",
    company: job?.company || "",
    countryId: job?.countryId || "",
    categoryId: job?.categoryId || "",
    jobType: job?.jobType || "Full-time",
    gender: job?.gender || "Any",
    salaryAmount: job?.salaryAmount?.toString() || "",
    salaryCurrency: job?.salaryCurrency || "QAR",
    salaryPeriod: job?.salaryPeriod || "month",
    vacancies: job?.vacancies?.toString() || "1",
    ltNumber: job?.ltNumber || "",
    postedDate: job?.postedDate?.slice(0, 10) || "",
    deadline: job?.deadline?.slice(0, 10) || "",
    requirements: job?.requirements || "",
    experience: job?.experience || "",
    education: job?.education || "",
    ageMin: job?.ageMin?.toString() || "",
    ageMax: job?.ageMax?.toString() || "",
    featured: job?.featured ?? false,
    status: job?.status || "draft",
  });

  const [benefits, setBenefits] = useState<string[]>(job?.benefits || []);
  const [newBenefit, setNewBenefit] = useState("");
  const [newspaperAdImage, setNewspaperAdImage] = useState<string>(
    job?.newspaperAdImage || ""
  );

  const isPending = isEditing ? put.isPending : create.isPending;

  const { onSuccess, onError } = useFormSubmit({
    entityName: "Job",
    redirectPath: "/dashboard/jobs",
    entityId: job?.id,
    revalidateAction: revalidateJobs,
  });

  const addBenefit = () => {
    if (newBenefit.trim()) {
      setBenefits([...benefits, newBenefit.trim()]);
      setNewBenefit("");
    }
  };

  const removeBenefit = (index: number) => {
    setBenefits(benefits.filter((_, i) => i !== index));
  };

  const updateBenefit = (index: number, value: string) => {
    setBenefits(benefits.map((b, i) => (i === index ? value : b)));
  };

  const handleBenefitKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addBenefit();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload: Record<string, any> = {
      title: values.title,
      slug: values.slug || undefined,
      company: values.company,
      countryId: values.countryId,
      categoryId: values.categoryId || undefined,
      jobType: values.jobType,
      gender: values.gender,
      salaryAmount:
        values.salaryAmount !== "" ? parseInt(values.salaryAmount, 10) : undefined,
      salaryCurrency: values.salaryCurrency || undefined,
      salaryPeriod: values.salaryPeriod || undefined,
      vacancies: values.vacancies !== "" ? parseInt(values.vacancies, 10) : undefined,
      ltNumber: values.ltNumber || undefined,
      postedDate: values.postedDate || undefined,
      deadline: values.deadline || undefined,
      requirements: values.requirements || undefined,
      benefits: benefits.length > 0 ? benefits : undefined,
      experience: values.experience || undefined,
      education: values.education || undefined,
      ageMin: values.ageMin !== "" ? parseInt(values.ageMin, 10) : undefined,
      ageMax: values.ageMax !== "" ? parseInt(values.ageMax, 10) : undefined,
      newspaperAdImage: newspaperAdImage || undefined,
      featured: values.featured,
      status: values.status,
    };

    if (isEditing) {
      put.mutate({ id: job.id, data: payload }, { onSuccess, onError });
    } else {
      create.mutate(payload, { onSuccess, onError });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {isPending && <SubmittingLoader status={isEditing ? "Updating job" : "Creating job"} />}

      {/* Basic Info */}
      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Job Information</h3>
          <p className="text-xs text-slate-500 mt-1">Basic job demand details.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Job Title *"
            name="title"
            value={values.title}
            onChange={handleChange}
            placeholder="e.g. Assistant Cook"
          />
          <FormField
            label="Company / Employer *"
            name="company"
            value={values.company}
            onChange={handleChange}
            placeholder="e.g. Tota Sushi Restaurant Company"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Slug"
            name="slug"
            value={values.slug}
            onChange={handleChange}
            placeholder="auto-generated-from-title"
          />
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Country *</label>
            <select
              name="countryId"
              value={values.countryId}
              onChange={(e) => setField("countryId", e.target.value)}
              className={selectClassName}
            >
              <option value="">Select a country</option>
              {countries.map((country) => (
                <option key={country.id} value={country.id}>
                  {country.flagEmoji ? `${country.flagEmoji} ` : ""}
                  {country.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Category</label>
            <select
              name="categoryId"
              value={values.categoryId}
              onChange={(e) => setField("categoryId", e.target.value)}
              className={selectClassName}
            >
              <option value="">No category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Job Type</label>
            <select
              name="jobType"
              value={values.jobType}
              onChange={(e) => setField("jobType", e.target.value)}
              className={selectClassName}
            >
              {JOB_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Gender</label>
            <select
              name="gender"
              value={values.gender}
              onChange={(e) => setField("gender", e.target.value)}
              className={selectClassName}
            >
              {GENDERS.map((gender) => (
                <option key={gender} value={gender}>
                  {gender}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Salary & Openings */}
      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Salary & Openings</h3>
          <p className="text-xs text-slate-500 mt-1">Pay, vacancies and the demand (LT) number.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <FormField
            label="Salary Amount"
            name="salaryAmount"
            type="number"
            value={values.salaryAmount}
            onChange={handleChange}
            placeholder="1200"
          />
          <FormField
            label="Salary Currency"
            name="salaryCurrency"
            value={values.salaryCurrency}
            onChange={handleChange}
            placeholder="QAR"
          />
          <FormField
            label="Salary Period"
            name="salaryPeriod"
            value={values.salaryPeriod}
            onChange={handleChange}
            placeholder="month"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Vacancies"
            name="vacancies"
            type="number"
            value={values.vacancies}
            onChange={handleChange}
            placeholder="1"
          />
          <FormField
            label="LT Number"
            name="ltNumber"
            value={values.ltNumber}
            onChange={handleChange}
            placeholder="e.g. 349799"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Posted Date"
            name="postedDate"
            type="date"
            value={values.postedDate}
            onChange={handleChange}
          />
          <FormField
            label="Deadline"
            name="deadline"
            type="date"
            value={values.deadline}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Requirements */}
      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Requirements & Qualifications</h3>
          <p className="text-xs text-slate-500 mt-1">What the candidate needs for this demand.</p>
        </div>

        <FormField
          label="Requirements"
          name="requirements"
          textarea
          rows={5}
          value={values.requirements}
          onChange={handleChange}
          placeholder="Detailed requirements for this job"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Experience"
            name="experience"
            value={values.experience}
            onChange={handleChange}
            placeholder="e.g. 2+ years"
          />
          <FormField
            label="Education"
            name="education"
            value={values.education}
            onChange={handleChange}
            placeholder="e.g. SEE"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Minimum Age"
            name="ageMin"
            type="number"
            value={values.ageMin}
            onChange={handleChange}
            placeholder="21"
          />
          <FormField
            label="Maximum Age"
            name="ageMax"
            type="number"
            value={values.ageMax}
            onChange={handleChange}
            placeholder="40"
          />
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Benefits</h3>
          <p className="text-xs text-slate-500 mt-1">Add benefits offered with this job, e.g. Food, Accommodation, Transportation.</p>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={newBenefit}
            onChange={(e) => setNewBenefit(e.target.value)}
            onKeyDown={handleBenefitKeyDown}
            placeholder="Type a benefit and press Enter"
            className="flex-1 h-10 rounded-md border border-slate-200 bg-white px-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
          <Button type="button" variant="outline" onClick={addBenefit} className="shrink-0">
            <Plus className="size-4" />
          </Button>
        </div>

        {benefits.length > 0 && (
          <div className="flex flex-col gap-2">
            {benefits.map((benefit, index) => (
              <div
                key={`benefit-${index}`}
                className="flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1"
              >
                <input
                  type="text"
                  value={benefit}
                  onChange={(e) => updateBenefit(index, e.target.value)}
                  className="flex-1 min-w-0 border-0 bg-transparent px-1 py-0.5 text-sm text-slate-700 focus:outline-none focus:ring-0 placeholder:text-slate-400"
                  placeholder="Benefit"
                />
                <button
                  type="button"
                  onClick={() => removeBenefit(index)}
                  className="text-slate-400 hover:text-red-500 transition-colors p-1"
                >
                  <X className="size-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Newspaper Ad */}
      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Newspaper Advertisement</h3>
          <p className="text-xs text-slate-500 mt-1">Upload the newspaper ad image or paste its URL.</p>
        </div>

        <FileUpload
          defaultImage={newspaperAdImage}
          onSuccess={(url) => setNewspaperAdImage(url)}
          folder="jobs"
        />

        <FormField
          label="Image URL"
          name="newspaperAdImage"
          value={newspaperAdImage}
          onChange={(e) => setNewspaperAdImage(e.target.value)}
          placeholder="https://..."
        />
      </div>

      {/* Status & Visibility */}
      <div className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Status & Visibility</h3>
          <p className="text-xs text-slate-500 mt-1">Only active jobs are shown on the public site.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Status</label>
            <select
              name="status"
              value={values.status}
              onChange={(e) => setField("status", e.target.value)}
              className={selectClassName}
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Featured</label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setField("featured", !values.featured)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                  values.featured ? "bg-primarymain" : "bg-slate-200"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block size-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    values.featured ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
              <span className="text-sm text-slate-500">
                {values.featured ? "Shown in featured jobs" : "Not featured"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <PrimaryButton
          type="submit"
          text={isEditing ? "Update Job" : "Create Job"}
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
