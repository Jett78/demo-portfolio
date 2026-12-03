"use client";

import { useState } from "react";
import DashboardHeading from "@/components/dashboard/dashboard-heading";
import DataTable, { Column } from "@/components/dashboard/data-table";
import DashboardPagination from "@/components/dashboard/dashboard-pagination";
import { Search, Star } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useCrud } from "@/hooks/useCRUD";
import { API_ROUTES } from "@/config/api-routes";
import { DeleteButton } from "@/components/dashboard/delete-button";
import { EditButton } from "@/components/dashboard/edit-button";
import { revalidateJobs } from "@/actions/revalidate-action";
import { useDebounce } from "@/hooks/useDebounce";
import type { Job } from "@/types/job";
import type { JobCountry } from "@/types/job-country";

const PAGE_SIZE = 10;

const STATUSES = ["draft", "active", "expired", "closed"] as const;

const statusStyles: Record<string, string> = {
  active: "bg-emerald-50 text-emerald-700",
  draft: "bg-slate-100 text-slate-500",
  expired: "bg-amber-50 text-amber-700",
  closed: "bg-rose-50 text-rose-700",
};

const filterSelectClassName =
  "h-11 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all";

export default function JobsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [countryId, setCountryId] = useState("");
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search);

  const { getAllPaginated } = useCrud<Job>({
    endpoint: `${API_ROUTES.JOB}/admin/all`,
    queryKey: "jobs",
  });

  const { getAllPaginated: getCountries } = useCrud<JobCountry>({
    endpoint: API_ROUTES.JOB_COUNTRY,
    queryKey: "job-countries",
  });

  const { data: countriesData } = getCountries({ take: 100, skip: 0 });
  const countries = countriesData?.items || [];

  const { data, isLoading, isError, error } = getAllPaginated({
    take: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
    ...(status ? { status } : {}),
    ...(countryId ? { countryId } : {}),
  });

  const jobs = data?.items || [];
  const total = data?.total || 0;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const columns: Column<Job>[] = [
    {
      key: "title",
      label: "Job",
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-bold text-slate-900 leading-none flex items-center gap-1.5">
            {row.title}
            {row.featured && (
              <Star className="size-3.5 text-amber-500 fill-amber-500" />
            )}
          </span>
          <span className="text-[10px] text-slate-400 font-medium mt-1">
            {row.company}
            {row.ltNumber ? ` · LT: ${row.ltNumber}` : ""}
          </span>
        </div>
      ),
    },
    {
      key: "country",
      label: "Country",
      render: (row) => (
        <span className="text-xs font-medium text-slate-700">
          {row.country
            ? `${row.country.flagEmoji ? `${row.country.flagEmoji} ` : ""}${row.country.name}`
            : "—"}
        </span>
      ),
    },
    {
      key: "category",
      label: "Category",
      render: (row) => (
        <span className="text-xs font-medium text-slate-700">
          {row.category?.name || "—"}
        </span>
      ),
    },
    {
      key: "salaryAmount",
      label: "Salary",
      render: (row) => (
        <span className="text-xs font-medium text-slate-700">
          {row.salaryAmount
            ? `${row.salaryCurrency} ${row.salaryAmount.toLocaleString()}/${row.salaryPeriod}`
            : "—"}
        </span>
      ),
    },
    {
      key: "vacancies",
      label: "Vacancies",
      render: (row) => (
        <span className="font-bold text-slate-900">{row.vacancies}</span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <span
          className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-widest ${
            statusStyles[row.status] || "bg-slate-100 text-slate-500"
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      className: "text-right",
      render: (row) => (
        <div className="flex items-center justify-end gap-2">
          <EditButton href={`/dashboard/jobs/${row.id}/edit`} />
          <DeleteButton
            id={row.id}
            endpoint={API_ROUTES.JOB}
            queryKey="jobs"
            entityName="job"
            onSuccess={revalidateJobs}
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
        title="Jobs"
        description="Manage job demands and overseas vacancies."
        path="jobs"
      />

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
          <Input
            placeholder="Search by title, company or LT number..."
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
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
        <select
          value={countryId}
          onChange={(e) => {
            setCountryId(e.target.value);
            setPage(1);
          }}
          className={filterSelectClassName}
        >
          <option value="">All Countries</option>
          {countries.map((country) => (
            <option key={country.id} value={country.id}>
              {country.name}
            </option>
          ))}
        </select>
      </div>

      <DataTable
        columns={columns}
        data={jobs}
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
    </div>
  );
}
