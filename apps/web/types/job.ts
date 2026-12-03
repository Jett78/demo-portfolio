import { BaseEntity } from "./base-entity";

export type JobType = "Full-time" | "Contract" | "Part-time";
export type JobGender = "Any" | "Male" | "Female";
export type JobStatus = "draft" | "active" | "expired" | "closed";

export interface JobCountrySummary {
  id: string;
  name: string;
  code?: string;
  flagEmoji?: string;
  imageKey?: string;
  region: string;
}

export interface JobCategorySummary {
  id: string;
  name: string;
  icon?: string;
}

export interface Job extends BaseEntity {
  title: string;
  slug: string;
  company: string;
  countryId: string;
  categoryId?: string;
  jobType: JobType;
  gender: JobGender;
  salaryAmount?: number;
  salaryCurrency: string;
  salaryPeriod: string;
  vacancies: number;
  ltNumber?: string;
  postedDate?: string;
  deadline?: string;
  requirements?: string;
  benefits?: string[];
  experience?: string;
  education?: string;
  ageMin?: number;
  ageMax?: number;
  newspaperAdImage?: string;
  featured: boolean;
  status: JobStatus;
  country?: JobCountrySummary;
  category?: JobCategorySummary;
}
