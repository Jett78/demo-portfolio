import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class JobCountrySummary {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiPropertyOptional()
  code?: string;

  @ApiPropertyOptional()
  flagEmoji?: string;

  @ApiPropertyOptional()
  imageKey?: string;

  @ApiProperty()
  region: string;

  constructor(partial: Record<string, any>) {
    this.id = partial.id;
    this.name = partial.name;
    this.code = partial.code ?? undefined;
    this.flagEmoji = partial.flagEmoji ?? undefined;
    this.imageKey = partial.imageKey ?? undefined;
    this.region = partial.region;
  }
}

export class JobCategorySummary {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiPropertyOptional()
  icon?: string;

  constructor(partial: Record<string, any>) {
    this.id = partial.id;
    this.name = partial.name;
    this.icon = partial.icon ?? undefined;
  }
}

export class JobEntity {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  slug: string;

  @ApiProperty()
  company: string;

  @ApiProperty()
  countryId: string;

  @ApiPropertyOptional()
  categoryId?: string;

  @ApiProperty()
  jobType: string;

  @ApiProperty()
  gender: string;

  @ApiPropertyOptional()
  salaryAmount?: number;

  @ApiProperty()
  salaryCurrency: string;

  @ApiProperty()
  salaryPeriod: string;

  @ApiProperty()
  vacancies: number;

  @ApiPropertyOptional()
  ltNumber?: string;

  @ApiPropertyOptional()
  postedDate?: string;

  @ApiPropertyOptional()
  deadline?: string;

  @ApiPropertyOptional()
  requirements?: string;

  @ApiPropertyOptional({ type: [String] })
  benefits?: string[];

  @ApiPropertyOptional()
  experience?: string;

  @ApiPropertyOptional()
  education?: string;

  @ApiPropertyOptional()
  ageMin?: number;

  @ApiPropertyOptional()
  ageMax?: number;

  @ApiPropertyOptional()
  newspaperAdImage?: string;

  @ApiProperty()
  featured: boolean;

  @ApiProperty()
  status: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiPropertyOptional({ type: JobCountrySummary })
  country?: JobCountrySummary;

  @ApiPropertyOptional({ type: JobCategorySummary })
  category?: JobCategorySummary;

  constructor(partial: Record<string, any>) {
    this.id = partial.id;
    this.title = partial.title;
    this.slug = partial.slug;
    this.company = partial.company;
    this.countryId = partial.countryId;
    this.categoryId = partial.categoryId ?? undefined;
    this.jobType = partial.jobType;
    this.gender = partial.gender;
    this.salaryAmount = partial.salaryAmount ?? undefined;
    this.salaryCurrency = partial.salaryCurrency;
    this.salaryPeriod = partial.salaryPeriod;
    this.vacancies = partial.vacancies;
    this.ltNumber = partial.ltNumber ?? undefined;
    this.postedDate = partial.postedDate ?? undefined;
    this.deadline = partial.deadline ?? undefined;
    this.requirements = partial.requirements ?? undefined;
    this.benefits = partial.benefits ?? undefined;
    this.experience = partial.experience ?? undefined;
    this.education = partial.education ?? undefined;
    this.ageMin = partial.ageMin ?? undefined;
    this.ageMax = partial.ageMax ?? undefined;
    this.newspaperAdImage = partial.newspaperAdImage ?? undefined;
    this.featured = partial.featured;
    this.status = partial.status;
    this.createdAt = partial.createdAt;
    this.updatedAt = partial.updatedAt;
    if (partial.country) {
      this.country = new JobCountrySummary(partial.country);
    }
    if (partial.category) {
      this.category = new JobCategorySummary(partial.category);
    }
  }
}
