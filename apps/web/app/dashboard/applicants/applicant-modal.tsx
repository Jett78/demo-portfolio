"use client";

import { useEffect, useState } from "react";
import {
  X,
  Mail,
  Phone,
  Calendar,
  MessageSquare,
  Briefcase,
  MapPin,
  GraduationCap,
  BookUser,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCrud } from "@/hooks/useCRUD";
import { API_ROUTES } from "@/config/api-routes";
import { showSuccess, showError } from "@/lib/toast-helper";
import type { Applicant, ApplicantStatus } from "@/types/applicant";

interface ApplicantModalProps {
  applicant: Applicant | null;
  onClose: () => void;
}

export const APPLICANT_STATUSES: { value: ApplicantStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "shortlisted", label: "Shortlisted" },
  { value: "screening", label: "Screening" },
  { value: "medical", label: "Medical" },
  { value: "visa", label: "Visa" },
  { value: "deployed", label: "Deployed" },
  { value: "rejected", label: "Rejected" },
];

export const applicantStatusStyles: Record<string, string> = {
  new: "bg-blue-50 text-blue-700",
  shortlisted: "bg-amber-50 text-amber-700",
  screening: "bg-purple-50 text-purple-700",
  medical: "bg-cyan-50 text-cyan-700",
  visa: "bg-indigo-50 text-indigo-700",
  deployed: "bg-emerald-50 text-emerald-700",
  rejected: "bg-rose-50 text-rose-700",
};

const selectClassName =
  "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary disabled:cursor-not-allowed disabled:opacity-50";

function DetailItem({ label, value }: { label: string; value?: string | number | null }) {
  return (
    <div className="p-3 bg-slate-50 rounded-xl">
      <p className="text-xs text-slate-500 font-medium">{label}</p>
      <p className="text-sm font-semibold text-slate-900 mt-0.5">
        {value !== undefined && value !== null && value !== "" ? value : "—"}
      </p>
    </div>
  );
}

export default function ApplicantModal({ applicant, onClose }: ApplicantModalProps) {
  const [status, setStatus] = useState<string>("");
  const [adminNotes, setAdminNotes] = useState<string>("");

  const { update } = useCrud<Record<string, any>>({
    endpoint: API_ROUTES.APPLICANT,
    queryKey: "applicants",
    isAuthenticated: true,
  });

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  useEffect(() => {
    if (applicant) {
      document.body.style.overflow = "hidden";
      setStatus(applicant.status);
      setAdminNotes(applicant.adminNotes || "");
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [applicant]);

  if (!applicant) return null;

  const handleSave = () => {
    update.mutate(
      {
        id: applicant.id,
        data: { status, adminNotes: adminNotes || undefined },
      },
      {
        onSuccess: (res: any) => {
          if (res?.success) {
            showSuccess("Applicant updated successfully");
            onClose();
          }
        },
        onError: (error: Error) => {
          showError(error.message || "Failed to update applicant");
        },
      }
    );
  };

  const formatDate = (value?: string) =>
    value
      ? new Date(value).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : undefined;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900">Applicant Details</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Close"
          >
            <X className="size-5 text-slate-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-center gap-4">
            <div className="size-14 rounded-full bg-primarymain flex items-center justify-center text-white text-xl font-bold shadow-lg">
              {applicant.fullName.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-lg font-bold text-slate-900">{applicant.fullName}</p>
              <span
                className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-widest mt-1 ${
                  applicantStatusStyles[applicant.status] || "bg-slate-100 text-slate-500"
                }`}
              >
                {applicant.status}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
              <div className="size-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <Mail className="size-5 text-primarymain" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Email</p>
                <p className="text-sm font-semibold text-slate-900">{applicant.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
              <div className="size-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <Phone className="size-5 text-primarymain" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Phone</p>
                <p className="text-sm font-semibold text-slate-900">{applicant.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
              <div className="size-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <Briefcase className="size-5 text-primarymain" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Applied For</p>
                <p className="text-sm font-semibold text-slate-900">
                  {applicant.job
                    ? `${applicant.job.title} — ${applicant.job.company}`
                    : "General Application"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
              <div className="size-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <Calendar className="size-5 text-primarymain" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Applied On</p>
                <p className="text-sm font-semibold text-slate-900">
                  {new Date(applicant.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-slate-700 mb-3">
              <BookUser className="size-4" />
              <span className="text-sm font-semibold">Personal & Documents</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <DetailItem label="Date of Birth" value={formatDate(applicant.dateOfBirth)} />
              <DetailItem label="Gender" value={applicant.gender} />
              <DetailItem label="Marital Status" value={applicant.maritalStatus} />
              <DetailItem label="Passport No." value={applicant.passportNumber} />
              <DetailItem label="Passport Expiry" value={formatDate(applicant.passportExpiry)} />
              <DetailItem
                label="Height / Weight"
                value={
                  applicant.heightCm || applicant.weightKg
                    ? `${applicant.heightCm ?? "—"} cm / ${applicant.weightKg ?? "—"} kg`
                    : undefined
                }
              />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-slate-700 mb-3">
              <MapPin className="size-4" />
              <span className="text-sm font-semibold">Address</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <DetailItem label="Province" value={applicant.province} />
              <DetailItem label="District" value={applicant.district} />
              <DetailItem label="Current Address" value={applicant.currentAddress} />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-slate-700 mb-3">
              <GraduationCap className="size-4" />
              <span className="text-sm font-semibold">Education</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <DetailItem label="Education Level" value={applicant.educationLevel} />
            </div>
          </div>

          {applicant.message && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-700">
                <MessageSquare className="size-4" />
                <span className="text-sm font-semibold">Message</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {applicant.message}
                </p>
              </div>
            </div>
          )}

          <div className="space-y-4 border-t border-slate-100 pt-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className={selectClassName}
                >
                  {APPLICANT_STATUSES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Admin Notes</label>
              <textarea
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                rows={3}
                placeholder="Internal notes about this applicant..."
                className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 flex gap-3">
          <Button
            onClick={handleSave}
            disabled={update.isPending}
            className="flex-1 bg-primarymain hover:bg-secondarymain text-white font-semibold"
          >
            {update.isPending ? "Saving..." : "Save Changes"}
          </Button>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 bg-slate-900 text-white font-semibold rounded-md hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
