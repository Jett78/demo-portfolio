import { BaseEntity, PaginatedResponse, CommonResponse } from "./base-entity";

export type ApplicantStatus =
  | "new"
  | "shortlisted"
  | "screening"
  | "medical"
  | "visa"
  | "deployed"
  | "rejected";

export interface ApplicantJobSummary {
  id: string;
  title: string;
  slug: string;
  company: string;
}

export interface Applicant extends BaseEntity {
  jobId?: string;
  fullName: string;
  phone: string;
  email: string;
  dateOfBirth?: string;
  gender?: string;
  maritalStatus?: string;
  passportNumber?: string;
  passportExpiry?: string;
  province?: string;
  district?: string;
  currentAddress?: string;
  educationLevel?: string;
  heightCm?: number;
  weightKg?: number;
  message?: string;
  status: ApplicantStatus;
  adminNotes?: string;
  job?: ApplicantJobSummary;
}

export type ApplicantListResponse = CommonResponse<PaginatedResponse<Applicant>>;
export type ApplicantResponse = CommonResponse<Applicant>;
