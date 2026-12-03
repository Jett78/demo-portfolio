"use server";

import { apiClient } from "@/lib/api-client";
import { API_ROUTES } from "@/config/api-routes";
import type { JobCategory } from "@/types/job-category";
import type { PaginatedResponse } from "@/types/base-entity";

export async function getJobCategories(): Promise<JobCategory[]> {
  try {
    const response = await apiClient<PaginatedResponse<JobCategory>>(
      `${API_ROUTES.JOB_CATEGORY}?take=100&isActive=true`,
      { next: { tags: ["job-categories"] } }
    );

    if (!response || !response.data) return [];
    const categories = response.data || [];
    return categories.sort((a, b) => a.sortOrder - b.sortOrder);
  } catch (error) {
    console.error("Error fetching job categories:", error);
    return [];
  }
}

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
