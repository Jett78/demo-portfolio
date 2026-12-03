"use client";

import { useState } from "react";
import DashboardHeading from "@/components/dashboard/dashboard-heading";
import DataTable, { Column } from "@/components/dashboard/data-table";
import DashboardPagination from "@/components/dashboard/dashboard-pagination";
import { Search, Mail, Phone, Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCrud } from "@/hooks/useCRUD";
import { API_ROUTES } from "@/config/api-routes";
import { DeleteButton } from "@/components/dashboard/delete-button";
import { useDebounce } from "@/hooks/useDebounce";
import ApplicantModal, {
  APPLICANT_STATUSES,
  applicantStatusStyles,
} from "./applicant-modal";
import type { Applicant } from "@/types/applicant";
import type { Job } from "@/types/job";

const PAGE_SIZE = 10;

const filterSelectClassName =
  "h-11 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all";

export default function ApplicantsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [jobId, setJobId] = useState("");
  const [page, setPage] = useState(1);
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);
  const debouncedSearch = useDebounce(search);

  const { getAllPaginated } = useCrud<Applicant>({
    endpoint: API_ROUTES.APPLICANT,
    queryKey: "applicants",
    isAuthenticated: true,
  });

  const { getAllPaginated: getJobs } = useCrud<Job>({
    endpoint: `${API_ROUTES.JOB}/admin/all`,
    queryKey: "jobs",
    isAuthenticated: true,
  });

  const { data: jobsData } = getJobs({ take: 100, skip: 0 });
  const jobs = jobsData?.items || [];

  const { data, isLoading, isError, error } = getAllPaginated({
    take: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
    ...(status ? { status } : {}),
    ...(jobId ? { jobId } : {}),
  });

  const applicants = data?.items || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const columns: Column<Applicant>[] = [
    {
      key: "fullName",
      label: "Applicant",
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-sm border border-slate-200">
            {row.fullName.charAt(0).toUpperCase()}
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-slate-900 leading-none">
              {row.fullName}
            </span>
            <div className="flex items-center gap-1 mt-1">
              <Mail className="size-3 text-slate-400" />
              <span className="text-[10px] text-slate-400 font-medium">
                {row.email}
              </span>
            </div>
            {row.phone && (
              <div className="flex items-center gap-1 mt-0.5">
                <Phone className="size-3 text-slate-400" />
                <span className="text-[10px] text-slate-400 font-medium">
                  {row.phone}
                </span>
              </div>
            )}
          </div>
        </div>
      ),
    },
    {
      key: "job",
      label: "Applied For",
      render: (row) => (
        <div className="flex flex-col">
          <span className="text-xs font-medium text-slate-700">
            {row.job ? row.job.title : "General Application"}
          </span>
          {row.job && (
            <span className="text-[10px] text-slate-400 font-medium mt-0.5">
              {row.job.company}
            </span>
          )}
        </div>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <span
          className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-widest ${
            applicantStatusStyles[row.status] || "bg-slate-100 text-slate-500"
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      key: "createdAt",
      label: "Applied On",
      render: (row) => (
        <span className="text-xs font-medium text-slate-700">
          {new Date(row.createdAt).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      className: "text-right",
      render: (row) => (
        <div className="flex items-center justify-end gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedApplicant(row)}
            className="h-8 px-3"
          >
            <Eye className="size-3.5 mr-1" />
            View
          </Button>
          <DeleteButton
            id={row.id}
            endpoint={API_ROUTES.APPLICANT}
            queryKey="applicants"
            entityName="applicant"
          />
        </div>
      ),
    },
  ];

  if (isError) {
    return (
      <div className="p-8 text-center text-rose-600 font-bold">
        Error: {(error as Error).message}
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <DashboardHeading
        title="Applicants"
        description="Manage candidates who applied for job demands."
      />

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
          <Input
            placeholder="Search by name or phone..."
            className="pl-10 h-11 bg-white border-slate-200 rounded-md focus:ring-primary/20 focus:border-primary transition-all font-medium"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          className={filterSelectClassName}
        >
          <option value="">All Statuses</option>
          {APPLICANT_STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        <select
          value={jobId}
          onChange={(e) => {
            setJobId(e.target.value);
            setPage(1);
          }}
          className={filterSelectClassName}
        >
          <option value="">All Jobs</option>
          {jobs.map((job) => (
            <option key={job.id} value={job.id}>
              {job.title}
            </option>
          ))}
        </select>
      </div>

      <DataTable
        columns={columns}
        data={applicants}
        isLoading={isLoading}
        className="shadow-2xl shadow-slate-200/40"
      />

      {totalPages > 1 && (
        <DashboardPagination
          page={page}
          setPage={setPage}
          totalPages={totalPages}
        />
      )}

      <ApplicantModal
        applicant={selectedApplicant}
        onClose={() => setSelectedApplicant(null)}
      />
    </div>
  );
}
