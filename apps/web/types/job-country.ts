import { BaseEntity } from "./base-entity";

export type JobRegion = "GULF" | "EUROPE" | "ASIA" | "OTHER";

export interface JobCountry extends BaseEntity {
  name: string;
  code?: string;
  flagEmoji?: string;
  imageKey?: string;
  region: JobRegion;
  sortOrder: number;
  isActive: boolean;
}
