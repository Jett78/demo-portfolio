"use client";

import Link from "next/link";
import {
  Users,
  FileText,
  MessageSquare,
  Star,
  Briefcase,
  UserCheck,
  UserPlus,
  Globe,
} from "lucide-react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { useCrud } from "@/hooks/useCRUD";
import { API_ROUTES } from "@/config/api-routes";
import { applicantStatusStyles } from "./applicants/applicant-modal";
import type { Applicant } from "@/types/applicant";

interface DashboardStats {
  blogs: number;
  testimonials: number;
  inquiries: number;
  users: number;
  services: number;
  team: number;
  faqs: number;
  jobs: number;
  applicants: number;
  newApplicants: number;
  countries: number;
}

export default function DashboardPage() {
  const { getAll } = useCrud<DashboardStats>({
    endpoint: API_ROUTES.DASHBOARD_STATS,
    queryKey: "dashboard-stats",
    isAuthenticated: true,
  });

  const { getAllPaginated: getApplicants } = useCrud<Applicant>({
    endpoint: API_ROUTES.APPLICANT,
    queryKey: "applicants",
    isAuthenticated: true,
  });

  const { data } = getAll();
  const stats = data as DashboardStats | undefined;

  const { data: applicantsData, isLoading: applicantsLoading } = getApplicants({
    take: 5,
    skip: 0,
  });
  const latestApplicants = applicantsData?.items || [];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-500 mt-1 text-xs">
          Welcome back! Here&apos;s what&apos;s happening with your site today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard label="Total Jobs" value={stats?.jobs ?? 0} icon={Briefcase} />
        <StatsCard label="Total Applicants" value={stats?.applicants ?? 0} icon={UserCheck} />
        <StatsCard label="New Applicants" value={stats?.newApplicants ?? 0} icon={UserPlus} />
        <StatsCard label="Countries" value={stats?.countries ?? 0} icon={Globe} />
        <StatsCard label="Total Blogs" value={stats?.blogs ?? 0} icon={FileText} />
        <StatsCard label="Testimonials" value={stats?.testimonials ?? 0} icon={Star} />
        <StatsCard label="Inquiries" value={stats?.inquiries ?? 0} icon={MessageSquare} />
        <StatsCard label="Total Users" value={stats?.users ?? 0} icon={Users} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900">Latest Applicants</h3>
            <Link
              href="/dashboard/applicants"
              className="text-xs font-semibold text-primarymain hover:underline"
            >
              View All
            </Link>
          </div>

          {applicantsLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-12 rounded-lg bg-slate-100 animate-pulse" />
              ))}
            </div>
          ) : latestApplicants.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              No applicants yet. New job applications will appear here.
            </p>
          ) : (
            <div className="space-y-3">
              {latestApplicants.map((applicant) => (
                <div
                  key={applicant.id}
                  className="flex items-center gap-3 rounded-lg border border-slate-100 p-3"
                >
                  <div className="size-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-sm border border-slate-200 shrink-0">
                    {applicant.fullName.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex flex-col min-w-0 flex-1">
                    <span className="text-sm font-bold text-slate-900 leading-none truncate">
                      {applicant.fullName}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium mt-1 truncate">
                      {applicant.job
                        ? `${applicant.job.title} — ${applicant.job.company}`
                        : "General Application"}
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-widest shrink-0 ${
                      applicantStatusStyles[applicant.status] ||
                      "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {applicant.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
