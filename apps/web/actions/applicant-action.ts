"use server";

import { apiClient } from "@/lib/api-client";
import { API_ROUTES } from "@/config/api-routes";
import type { CommonResponse } from "@/types/base-entity";
import type { Applicant } from "@/types/applicant";

export interface CreateApplicantDto {
  jobId?: string;
  fullName: string;
  phone: string;
  email: string;
  dateOfBirth: string;
  gender: string;
  maritalStatus?: string;
  passportNumber?: string;
  passportExpiry?: string;
  province: string;
  district: string;
  currentAddress: string;
  educationLevel: string;
  heightCm?: number;
  weightKg?: number;
  message?: string;
}

export async function createApplicant(
  data: CreateApplicantDto
): Promise<CommonResponse<Applicant>> {
  const response = await apiClient<CommonResponse<Applicant>>(
    API_ROUTES.APPLICANT,
    {
      method: "POST",
      body: JSON.stringify(data),
    }
  );
  return response;
}
