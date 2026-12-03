"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { createApplicant } from "@/actions/applicant-action";
import SubmittingLoader from "@/components/dashboard/submitting-loader";
import Swal from "sweetalert2";
import type { Job } from "@/types/job";

const inputClasses =
  "w-full outline-none px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 text-sm transition-all duration-200 placeholder:text-gray-400";

const labelClasses = "text-sm font-semibold text-gray-700 block";

const PROVINCES = [
  "Koshi",
  "Madhesh",
  "Bagmati",
  "Gandaki",
  "Lumbini",
  "Karnali",
  "Sudurpashchim",
];

const EDUCATION_LEVELS = ["SEE", "+2", "Bachelor", "Master", "PhD", "Other"];

interface ApplicantFormProps {
  job?: Job | null;
  jobs?: Job[];
}

export default function ApplicantForm({ job, jobs }: ApplicantFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    jobId: job?.id || "",
    fullName: "",
    phone: "",
    email: "",
    dateOfBirth: "",
    gender: "",
    maritalStatus: "",
    passportNumber: "",
    passportExpiry: "",
    province: "",
    district: "",
    currentAddress: "",
    educationLevel: "",
    heightCm: "",
    weightKg: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await createApplicant({
        jobId: formData.jobId || undefined,
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        maritalStatus: formData.maritalStatus || undefined,
        passportNumber: formData.passportNumber || undefined,
        passportExpiry: formData.passportExpiry || undefined,
        province: formData.province,
        district: formData.district,
        currentAddress: formData.currentAddress,
        educationLevel: formData.educationLevel,
        heightCm: formData.heightCm ? Number(formData.heightCm) : undefined,
        weightKg: formData.weightKg ? Number(formData.weightKg) : undefined,
        message: formData.message || undefined,
      });
      setSubmitted(true);
      Swal.fire({
        icon: "success",
        title: "Application Submitted!",
        text: "Thank you! Our team will review your application and contact you soon.",
        confirmButtonColor: "#2563eb",
        confirmButtonText: "OK",
      });
    } catch {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong while submitting. Please check your details and try again.",
        confirmButtonColor: "#2563eb",
        confirmButtonText: "OK",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-10 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-blue-600 to-cyan-500 shadow-lg shadow-blue-500/25">
          <CheckCircle2 className="h-8 w-8 text-white" />
        </div>
        <h3 className="mt-6 text-2xl font-bold text-gray-900">
          Application submitted successfully
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-600">
          Thank you for applying{job ? ` for ${job.title}` : ""}. Our team will
          review your details and contact you on{" "}
          <span className="font-semibold text-gray-800">{formData.phone}</span>{" "}
          if you are shortlisted.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/jobs"
            className="rounded-full bg-linear-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:shadow-xl"
          >
            Browse More Jobs
          </Link>
          <Link
            href="/"
            className="rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:border-blue-600 hover:text-primarymain"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {isSubmitting && <SubmittingLoader status="Submitting application" />}

      {!job && jobs && jobs.length > 0 && (
        <div className="space-y-2">
          <label className={labelClasses}>Applying For (optional)</label>
          <select
            name="jobId"
            value={formData.jobId}
            onChange={handleChange}
            className={inputClasses}
          >
            <option value="">General Application — no specific job</option>
            {jobs.map((j) => (
              <option key={j.id} value={j.id}>
                {j.title} — {j.country?.name || ""} ({j.company})
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Personal info */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label className={labelClasses}>
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className={inputClasses}
            placeholder="e.g. Ram Bahadur Thapa"
            required
            minLength={3}
            maxLength={255}
          />
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={inputClasses}
            placeholder="+977-98XXXXXXXX"
            required
            minLength={7}
            maxLength={50}
          />
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={inputClasses}
            placeholder="you@example.com"
            required
            maxLength={255}
          />
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>
            Date of Birth <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            className={inputClasses}
            required
          />
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>
            Gender <span className="text-red-500">*</span>
          </label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className={inputClasses}
            required
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>Marital Status</label>
          <select
            name="maritalStatus"
            value={formData.maritalStatus}
            onChange={handleChange}
            className={inputClasses}
          >
            <option value="">Select status</option>
            <option value="Single">Single</option>
            <option value="Married">Married</option>
            <option value="Divorced">Divorced</option>
            <option value="Widowed">Widowed</option>
          </select>
        </div>
      </div>

      {/* Passport */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label className={labelClasses}>Passport Number</label>
          <input
            name="passportNumber"
            value={formData.passportNumber}
            onChange={handleChange}
            className={inputClasses}
            placeholder="Leave blank if not issued yet"
            maxLength={50}
          />
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>Passport Expiry Date</label>
          <input
            type="date"
            name="passportExpiry"
            value={formData.passportExpiry}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>
      </div>

      {/* Address */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label className={labelClasses}>
            Province <span className="text-red-500">*</span>
          </label>
          <select
            name="province"
            value={formData.province}
            onChange={handleChange}
            className={inputClasses}
            required
          >
            <option value="">Select province</option>
            {PROVINCES.map((province) => (
              <option key={province} value={province}>
                {province}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>
            District <span className="text-red-500">*</span>
          </label>
          <input
            name="district"
            value={formData.district}
            onChange={handleChange}
            className={inputClasses}
            placeholder="e.g. Kathmandu"
            required
            maxLength={100}
          />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label className={labelClasses}>
            Current Address <span className="text-red-500">*</span>
          </label>
          <input
            name="currentAddress"
            value={formData.currentAddress}
            onChange={handleChange}
            className={inputClasses}
            placeholder="Municipality, ward and street"
            required
            maxLength={500}
          />
        </div>
      </div>

      {/* Education & body */}
      <div className="grid gap-5 sm:grid-cols-3">
        <div className="space-y-2">
          <label className={labelClasses}>
            Education Level <span className="text-red-500">*</span>
          </label>
          <select
            name="educationLevel"
            value={formData.educationLevel}
            onChange={handleChange}
            className={inputClasses}
            required
          >
            <option value="">Select level</option>
            {EDUCATION_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>Height (cm)</label>
          <input
            type="number"
            name="heightCm"
            value={formData.heightCm}
            onChange={handleChange}
            className={inputClasses}
            placeholder="e.g. 170"
            min={100}
            max={250}
          />
        </div>
        <div className="space-y-2">
          <label className={labelClasses}>Weight (kg)</label>
          <input
            type="number"
            name="weightKg"
            value={formData.weightKg}
            onChange={handleChange}
            className={inputClasses}
            placeholder="e.g. 65"
            min={25}
            max={250}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className={labelClasses}>Message / Experience</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          className={inputClasses}
          placeholder="Tell us about your work experience, skills or anything else we should know…"
          rows={4}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-linear-to-r from-blue-600 to-cyan-500 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-12"
      >
        {isSubmitting ? "Submitting…" : "Submit Application"}
      </button>
    </form>
  );
}
