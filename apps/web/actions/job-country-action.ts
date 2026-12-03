"use server";

import { apiClient } from "@/lib/api-client";
import { API_ROUTES } from "@/config/api-routes";
import type { JobCountry } from "@/types/job-country";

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
