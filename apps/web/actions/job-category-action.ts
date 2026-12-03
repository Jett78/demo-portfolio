"use server";

import { apiClient } from "@/lib/api-client";
import { API_ROUTES } from "@/config/api-routes";
import type { JobCategory } from "@/types/job-category";

export async function getJobCategoryById(id: string): Promise<JobCategory | null> {
  try {
    const response = await apiClient<{ data: JobCategory }>(
      `${API_ROUTES.JOB_CATEGORY}/${id}`,
      { next: { tags: [`job-category-${id}`] } }
    );

    if (!response || !response.data) return null;
    return response.data;
  } catch (error) {
    console.error("Error fetching job category:", error);
    return null;
  }
}
