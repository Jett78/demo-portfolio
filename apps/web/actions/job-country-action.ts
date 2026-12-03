"use server";

import { apiClient } from "@/lib/api-client";
import { API_ROUTES } from "@/config/api-routes";
import type { JobCountry } from "@/types/job-country";
import type { PaginatedResponse } from "@/types/base-entity";

export async function getJobCountries(): Promise<JobCountry[]> {
  try {
    const response = await apiClient<PaginatedResponse<JobCountry>>(
      `${API_ROUTES.JOB_COUNTRY}?take=100&isActive=true`,
      { next: { tags: ["job-countries"] } }
    );

    if (!response || !response.data) return [];
    const countries = response.data || [];
    return countries.sort((a, b) => a.sortOrder - b.sortOrder);
  } catch (error) {
    console.error("Error fetching job countries:", error);
    return [];
  }
}

export async function getJobCountryById(id: string): Promise<JobCountry | null> {
  try {
    const response = await apiClient<{ data: JobCountry }>(
      `${API_ROUTES.JOB_COUNTRY}/${id}`,
      { next: { tags: [`job-country-${id}`] } }
    );

    if (!response || !response.data) return null;
    return response.data;
  } catch (error) {
    console.error("Error fetching job country:", error);
    return null;
  }
}
