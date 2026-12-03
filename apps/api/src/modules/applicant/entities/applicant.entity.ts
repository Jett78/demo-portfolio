import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ApplicantJobSummary {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  slug: string;

  @ApiProperty()
  company: string;

  constructor(partial: Record<string, any>) {
    this.id = partial.id;
    this.title = partial.title;
    this.slug = partial.slug;
    this.company = partial.company;
  }
}

export class ApplicantEntity {
  @ApiPropertyOptional()
  id: string;

  @ApiPropertyOptional()
  jobId?: string;

  @ApiProperty()
  fullName: string;

  @ApiProperty()
  phone: string;

  @ApiProperty()
  email: string;

  @ApiPropertyOptional()
  dateOfBirth?: string;

  @ApiPropertyOptional()
  gender?: string;

  @ApiPropertyOptional()
  maritalStatus?: string;

  @ApiPropertyOptional()
  passportNumber?: string;

  @ApiPropertyOptional()
  passportExpiry?: string;

  @ApiPropertyOptional()
  province?: string;

  @ApiPropertyOptional()
  district?: string;

  @ApiPropertyOptional()
  currentAddress?: string;

  @ApiPropertyOptional()
  educationLevel?: string;

  @ApiPropertyOptional()
  heightCm?: number;

  @ApiPropertyOptional()
  weightKg?: number;

  @ApiPropertyOptional()
  message?: string;

  @ApiProperty()
  status: string;

  @ApiPropertyOptional()
  adminNotes?: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiPropertyOptional({ type: ApplicantJobSummary })
  job?: ApplicantJobSummary;

  constructor(partial: Record<string, any>) {
    this.id = partial.id;
    this.jobId = partial.jobId ?? undefined;
    this.fullName = partial.fullName;
    this.phone = partial.phone;
    this.email = partial.email;
    this.dateOfBirth = partial.dateOfBirth ?? undefined;
    this.gender = partial.gender ?? undefined;
    this.maritalStatus = partial.maritalStatus ?? undefined;
    this.passportNumber = partial.passportNumber ?? undefined;
    this.passportExpiry = partial.passportExpiry ?? undefined;
    this.province = partial.province ?? undefined;
    this.district = partial.district ?? undefined;
    this.currentAddress = partial.currentAddress ?? undefined;
    this.educationLevel = partial.educationLevel ?? undefined;
    this.heightCm = partial.heightCm ?? undefined;
    this.weightKg = partial.weightKg ?? undefined;
    this.message = partial.message ?? undefined;
    this.status = partial.status;
    this.adminNotes = partial.adminNotes ?? undefined;
    this.createdAt = partial.createdAt;
    this.updatedAt = partial.updatedAt;
    if (partial.job) {
      this.job = new ApplicantJobSummary(partial.job);
    }
  }
}
