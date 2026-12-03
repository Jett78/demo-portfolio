"use server";

import { apiClient } from "@/lib/api-client";
import { API_ROUTES } from "@/config/api-routes";
import type { Job } from "@/types/job";
import type { PaginatedResponse } from "@/types/base-entity";

export interface GetJobsParams {
  skip?: number;
  take?: number;
  search?: string;
  countryId?: string;
  categoryId?: string;
  jobType?: string;
  featured?: boolean;
}

export interface JobsResult {
  jobs: Job[];
  total: number;
  skip: number;
  take: number;
  hasMore: boolean;
}

const EMPTY_RESULT: JobsResult = {
  jobs: [],
  total: 0,
  skip: 0,
  take: 10,
  hasMore: false,
};

export async function getJobs(params?: GetJobsParams): Promise<JobsResult> {
  try {
    const searchParams = new URLSearchParams();
    if (params?.skip !== undefined) searchParams.set("skip", String(params.skip));
    if (params?.take !== undefined) searchParams.set("take", String(params.take));
    else searchParams.set("take", "10");
    if (params?.search) searchParams.set("search", params.search);
    if (params?.countryId) searchParams.set("countryId", params.countryId);
    if (params?.categoryId) searchParams.set("categoryId", params.categoryId);
    if (params?.jobType) searchParams.set("jobType", params.jobType);
    if (params?.featured !== undefined)
      searchParams.set("featured", String(params.featured));

    const query = searchParams.toString();
    const url = query ? `${API_ROUTES.JOB}?${query}` : API_ROUTES.JOB;

    const response = await apiClient<PaginatedResponse<Job>>(url, {
      next: { tags: ["jobs"] },
    });

    if (!response || !response.data) return EMPTY_RESULT;
    return {
      jobs: response.data || [],
      total: response.total || 0,
      skip: response.skip || 0,
      take: response.take || 10,
      hasMore: response.hasMore || false,
    };
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return EMPTY_RESULT;
  }
}

export async function getJobById(id: string): Promise<Job | null> {
  try {
    const response = await apiClient<{ data: Job }>(
      `${API_ROUTES.JOB}/${id}`,
      { next: { tags: [`job-${id}`] } }
    );

    if (!response || !response.data) return null;
    return response.data;
  } catch (error) {
    console.error("Error fetching job:", error);
    return null;
  }
}

export async function getJobBySlug(slug: string): Promise<Job | null> {
  try {
    const response = await apiClient<{ data: Job }>(
      `${API_ROUTES.JOB}/slug/${slug}`,
      { next: { tags: [`job-${slug}`, "jobs"] } }
    );

    if (!response || !response.data) return null;
    return response.data;
  } catch (error) {
    console.error("Error fetching job by slug:", error);
    return null;
  }
}

export async function getSimilarJobs(slug: string): Promise<Job[]> {
  try {
    const response = await apiClient<{ data: Job[] }>(
      `${API_ROUTES.JOB}/slug/${slug}/similar`,
      { next: { tags: [`job-${slug}-similar`, "jobs"] } }
    );

    if (!response || !response.data) return [];
    return response.data || [];
  } catch (error) {
    console.error("Error fetching similar jobs:", error);
    return [];
  }
}

export interface JobCountryCount {
  countryId: string;
  count: number;
}

export async function getJobCountsByCountry(): Promise<JobCountryCount[]> {
  try {
    const response = await apiClient<{ data: JobCountryCount[] }>(
      `${API_ROUTES.JOB}/counts/by-country`,
      { next: { tags: ["jobs"] } }
    );

    if (!response || !response.data) return [];
    return response.data || [];
  } catch (error) {
    console.error("Error fetching job counts by country:", error);
    return [];
  }
}
