import { BaseEntity } from "./base-entity";

export interface JobCategory extends BaseEntity {
  name: string;
  icon?: string;
  sortOrder: number;
  isActive: boolean;
}
