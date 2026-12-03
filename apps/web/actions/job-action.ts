"use server";

import { apiClient } from "@/lib/api-client";
import { API_ROUTES } from "@/config/api-routes";
import type { Job } from "@/types/job";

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
